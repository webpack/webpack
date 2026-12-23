const cache = globalThis.key;
function read() {
	return cache;
}
Reflect.get(globalThis, globalThis.key);
