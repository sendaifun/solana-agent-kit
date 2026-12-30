import type { Action } from "../types/action";

const MAX_ACTIONS = 128;

export function limitActions(actions: Action[]): Action[] {
  if (actions.length > MAX_ACTIONS) {
    console.warn(
      `Too many actions provided. Only a maximum of ${MAX_ACTIONS} actions allowed. You provided ${actions.length}, the last ${actions.length - MAX_ACTIONS} will be ignored.`,
    );
  }
  return actions.slice(0, MAX_ACTIONS);
}
