function notify() {
	const key = "shown";
	if (globalThis.state.get(key) !== true) {
		globalThis.show("first time");
	}
}
export function run(a) {
	if (a) {
		for (const item of a) globalThis.next(item);
	} else {
		notify();
	}
}
