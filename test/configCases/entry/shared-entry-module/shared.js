import state from "./state";

state.runs++;

export let count = 1;

export const increment = () => {
	count++;
};
