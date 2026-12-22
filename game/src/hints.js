// hints.js — a hint only once the room has stalled, three per game, never the answer.
export const STALL_MS = 40_000;
export const MAX_HINTS = 3;

export function hintFor(state) {
  if (!state.cushionMoved) return 'Miso is asleep on something. Cats always sit on the important thing. Click her cushion.';
  if (!state.hasKey) return 'There it is — a brass key under the cushion. Click it to pick it up.';
  if (!state.drawerOpen) return 'Select the brass key in your bag, then click the padlocked drawer under the counter.';
  if (!state.hasChecklist) return 'The drawer is open. Take the torch and the closing checklist.';
  if (!state.keypadOpen) return 'The checklist mentions tonight\u2019s menu and closing time. Read the blackboard prices in order, then look at the stopped clock.';
  if (!state.photoLit) return 'The paw dial wants the greeters in photo order, but the photo wall is too dim to read collar colours. What did the drawer give you?';
  if (!state.dialOpen) return 'Now you can see them: red, blue, yellow collars, left to right in the photo. Turn the paw dial to each cat in that order and press the paw.';
  return 'All three locks are open. The door, and six very patient cats, are waiting.';
}
