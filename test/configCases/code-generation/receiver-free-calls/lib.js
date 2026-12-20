// A module using eval() is never concatenated, so the calls reach it from outside.
eval("");

export const arrow = (value) => value + 1;
export function plain() {
	return this;
}
const local = (value) => value + 3;
export { local as renamed };
export const notArrow = function () {
	return this;
};
const twice = (value) => value * 2;
export default twice;
