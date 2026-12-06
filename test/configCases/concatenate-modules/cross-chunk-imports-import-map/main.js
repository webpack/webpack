import { lib } from "./lib";
import { state } from "./state";

state.value = lib();
export const load = () =>
	Promise.all([
		import(/* webpackChunkName: "a" */ "./a"),
		import(/* webpackChunkName: "b" */ "./b")
	]);
