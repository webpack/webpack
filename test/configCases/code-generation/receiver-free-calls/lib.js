// A module using eval() is never concatenated, so the calls reach it from outside.
eval("");

export const arrow = (value) => value + 1;
export function plain() {
	return this;
}
// eval() may write it, so it keeps the wrapper.
export function evaluated(value) {
	return value + 4;
}
const local = (value) => value + 3;
export { local as renamed };
export const notArrow = function () {
	return this;
};
const twice = (value) => value * 2;
export default twice;
