(function () {
  const game = window.CampusAdventure;
  const stallsById = new Map(game.stalls.map((stall) => [stall.id, stall]));
  let elements;
  let selectedStallId = null;
  let onArrival = function () {};

  function setFeedback(message) {
    elements.feedback.textContent = message;
  }

  function clearRouteHighlight() {
    elements.stalls.forEach((stallElement) => stallElement.classList.remove("is-active"));
    selectedStallId = null;
  }

  function visit(stallId, focusCard) {
    const stall = stallsById.get(stallId);
    if (!stall) return;

    selectedStallId = stallId;
    elements.stalls.forEach((stallElement) => {
      stallElement.classList.toggle("is-active", stallElement.dataset.stallId === stallId);
    });
    elements.emptyPanel.hidden = true;
    elements.card.hidden = false;
    elements.kicker.textContent = stall.kicker;
    elements.title.textContent = stall.title;
    elements.content.innerHTML = stall.content;
    elements.notice.textContent = "";
    if (focusCard) elements.title.focus();

    setFeedback(`Walking to ${stall.title}...`);
    game.character.walkTo(stall.position, stallId);
  }

  function arrive(stallId) {
    const stallElement = elements.stalls.find((item) => item.dataset.stallId === stallId);
    if (stallElement) stallElement.classList.add("is-arrived");
    const stall = stallsById.get(stallId);
    if (stall) setFeedback(`Arrived at ${stall.title}. Explore the panel for details.`);
    onArrival(stallId);
  }

  function moveManually(direction) {
    if (selectedStallId) clearRouteHighlight();
    game.character.move(direction);
    setFeedback(direction < 0 ? "Walking left." : "Walking right.");
  }

  function stopManualMovement() {
    game.character.stop();
  }

  function initialize(options) {
    onArrival = options.onArrival;
    elements = {
      feedback: document.getElementById("game-feedback"),
      stalls: Array.from(document.querySelectorAll(".market-stall")),
      emptyPanel: document.querySelector("[data-stall-empty]"),
      card: document.querySelector("[data-stall-card]"),
      kicker: document.querySelector("[data-card-kicker]"),
      title: document.querySelector("[data-card-title]"),
      content: document.querySelector("[data-card-content]"),
      notice: document.querySelector("[data-card-notice]")
    };

    game.character.initialize(document.getElementById("student-character"), arrive);

    elements.stalls.forEach((stallElement) => {
      const stallId = stallElement.dataset.stallId;
      stallElement.addEventListener("click", () => visit(stallId, false));
      stallElement.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          visit(stallId, true);
        }
      });
    });

    document.querySelectorAll("[data-move]").forEach((button) => {
      button.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        button.setPointerCapture(event.pointerId);
        moveManually(button.dataset.move === "left" ? -1 : 1);
      });
      button.addEventListener("pointerup", stopManualMovement);
      button.addEventListener("pointercancel", stopManualMovement);
      button.addEventListener("lostpointercapture", stopManualMovement);
      button.addEventListener("click", (event) => event.preventDefault());
    });

    document.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const activeElement = document.activeElement;
      const isInteractive = activeElement && activeElement.closest(
        "a, button, input, textarea, select, [contenteditable='true']"
      );
      if (isInteractive) return;

      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        event.preventDefault();
        moveManually(-1);
      } else if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        event.preventDefault();
        moveManually(1);
      }
    });
    document.addEventListener("keyup", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight" ||
          event.key.toLowerCase() === "a" || event.key.toLowerCase() === "d") {
        stopManualMovement();
      }
    });

    document.querySelector("[data-card-close]").addEventListener("click", () => {
      elements.card.hidden = true;
      elements.emptyPanel.hidden = false;
      if (selectedStallId) {
        const selected = elements.stalls.find((item) => item.dataset.stallId === selectedStallId);
        if (selected) selected.focus();
      }
    });
  }

  game.interactions = { initialize, visit, arrive, setFeedback, elements: function () { return elements; } };
})();
