import { plain } from "./lib";

// A module reading its own id is never concatenated.
export const id = __webpack_module__.id;

// Each function below is written, so a call keeps the receiver wrapper.
export function swapped() {
	return "swapped";
}
export function looped() {
	return "looped";
}
export function bumped() {
	return "bumped";
}
export function reassigned() {
	return "reassigned";
}
export function required() {
	return "required";
}
export function write() {
	// renamed, so the parser offers only the `assign` hook
	required = require;
	reassigned = plain;
	[swapped] = [swapped];
	for (looped of [looped]);
	bumped++;
}
