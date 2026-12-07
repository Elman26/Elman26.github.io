(function () {
  const game = window.CampusAdventure;
  const exploredStalls = new Set();
  const stage = document.getElementById("campus-stage");
  const world = document.getElementById("campus-world");
  const progressBar = document.querySelector(".game-progress__track");
  const progressCurrent = document.querySelector("[data-progress-current]");
  const progressFill = document.querySelector("[data-progress-fill]");
  const completionMessage = document.querySelector("[data-completion-message]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let lastFrameTime = 0;
  let activeTriggerZone = null;
  const triggerZones = game.stalls.map((stall) => ({
    id: stall.id,
    left: stall.position - 50,
    right: stall.position + 50
  }));

  function updateProgress(stallId) {
    if (exploredStalls.has(stallId)) return;
    exploredStalls.add(stallId);
    const count = exploredStalls.size;
    progressCurrent.textContent = String(count);
    progressFill.style.width = `${count * 20}%`;
    progressBar.setAttribute("aria-valuenow", String(count));

    const elements = game.interactions.elements();
    elements.notice.textContent = `Explored ${count} of 5 stalls.`;
    if (count === game.stalls.length) {
      completionMessage.hidden = false;
      game.interactions.setFeedback("You have explored all five stalls. Thanks for visiting!");
    }
  }

  function updateCamera() {
    if (window.innerWidth > 680) {
      world.style.transform = "";
      return;
    }

    const scale = stage.clientHeight / 560;
    const fullWidth = 1400 * scale;
    const desiredOffset = stage.clientWidth / 2 - game.character.state.x * scale;
    const minOffset = Math.min(0, stage.clientWidth - fullWidth);
    const offset = Math.max(minOffset, Math.min(0, desiredOffset));
    world.style.transform = `translateX(${offset.toFixed(2)}px)`;
  }

  function updateTriggerZones() {
    if (!game.character.state.manualMovement) return;

    const characterX = game.character.state.x;
    const matchedZone = triggerZones.find(
      (zone) => characterX >= zone.left && characterX <= zone.right
    );
    if (matchedZone) {
      if (activeTriggerZone !== matchedZone.id) {
        activeTriggerZone = matchedZone.id;
        game.interactions.openPanel(matchedZone.id, false);
        game.interactions.setFeedback(
          `${game.stalls.find((stall) => stall.id === matchedZone.id).title} stall activated.`
        );
        updateProgress(matchedZone.id);
      }
      return;
    }

    if (activeTriggerZone !== null) {
      activeTriggerZone = null;
      game.interactions.resetPanel();
      game.interactions.setFeedback("Explore the path to find another stall.");
    }
  }

  function frame(timestamp) {
    if (!lastFrameTime) lastFrameTime = timestamp;
    const delta = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
    lastFrameTime = timestamp;
    game.character.update(delta);
    updateTriggerZones();
    updateCamera();
    window.requestAnimationFrame(frame);
  }

  game.interactions.initialize({ onArrival: updateProgress });
  window.addEventListener("resize", updateCamera);
  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", updateCamera);
  }
  updateCamera();
  window.requestAnimationFrame(frame);
})();
