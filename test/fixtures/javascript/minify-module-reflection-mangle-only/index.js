const cache = globalThis.key;
export function read() {
	return cache;
}
Reflect.get(globalThis, globalThis.key);
