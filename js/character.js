(function () {
  const game = window.CampusAdventure;
  const state = {
    x: 72,
    direction: 1,
    inputDirection: 0,
    target: null,
    onArrival: null,
    manualMovement: false,
    minX: 36,
    maxX: 1364,
    speed: 185
  };
  let characterElement;

  function render() {
    if (!characterElement) return;
    characterElement.setAttribute(
      "transform",
      `translate(${state.x.toFixed(2)} 364) scale(${state.direction} 1)`
    );
    characterElement.classList.toggle("is-walking", Boolean(state.inputDirection || state.target));
  }

  function move(direction) {
    state.target = null;
    state.manualMovement = true;
    state.inputDirection = Math.sign(direction);
    if (state.inputDirection) state.direction = state.inputDirection;
    render();
  }

  function stop() {
    state.inputDirection = 0;
    render();
  }

  function walkTo(position, stallId) {
    state.manualMovement = false;
    const targetX = Math.max(state.minX, Math.min(state.maxX, position));
    state.inputDirection = 0;
    if (Math.abs(state.x - targetX) < 1) {
      state.x = targetX;
      state.target = null;
      render();
      if (state.onArrival) state.onArrival(stallId);
      return;
    }
    state.target = { x: targetX, stallId };
    state.direction = targetX > state.x ? 1 : -1;
    render();
  }

  function update(deltaSeconds) {
    let direction = state.inputDirection;
    if (state.target) {
      const difference = state.target.x - state.x;
      direction = Math.sign(difference);
      state.direction = direction || state.direction;
      const step = state.speed * deltaSeconds;
      if (Math.abs(difference) <= step) {
        state.x = state.target.x;
        const stallId = state.target.stallId;
        state.target = null;
        render();
        if (state.onArrival) state.onArrival(stallId);
        return;
      }
    }
    if (!direction) return;

    state.x = Math.max(state.minX, Math.min(state.maxX, state.x + direction * state.speed * deltaSeconds));
    if (state.x === state.minX || state.x === state.maxX) state.inputDirection = 0;
    render();
  }

  function initialize(element, onArrival) {
    characterElement = element;
    state.onArrival = onArrival;
    render();
  }

  game.character = { initialize, move, stop, walkTo, update, state };
})();
