/* ----- b. Commit History Log: reducer driving undo/redo + revert ----- */
export function reducer(state, action) {
  switch (action.type) {
    case "REVERT": {
      const next = { ...state.contents, [action.fileId]: action.content };
      return { contents: next, past: [...state.past, state.contents], future: [] };
    }
    case "UNDO": {
      if (!state.past.length) return state;
      const prev = state.past[state.past.length - 1];
      return {
        contents: prev,
        past: state.past.slice(0, -1),
        future: [state.contents, ...state.future],
      };
    }
    case "REDO": {
      if (!state.future.length) return state;
      const next = state.future[0];
      return {
        contents: next,
        past: [...state.past, state.contents],
        future: state.future.slice(1),
      };
    }
    default:
      return state;
  }
}
