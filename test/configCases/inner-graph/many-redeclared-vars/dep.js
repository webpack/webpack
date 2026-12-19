export const calls = { count: 0 };
export function count() {
	calls.count++;
	return 1;
}
