export const val = 42;
export function who() {
	return this;
}
export const obj = {
	val: 7,
	who() {
		return this;
	}
};
