it("should instantiate a WebAssembly module with a shared memory exported from JavaScript", function () {
	return Promise.all([
		import("./memory.js"),
		import("./module.wasm"),
		import("./module.wasm?second")
	]).then(function ([{ memory }, first, second]) {
		expect(memory.buffer).toBeInstanceOf(SharedArrayBuffer);

		first.set(42);
		expect(second.get()).toBe(42);
		expect(new Int32Array(memory.buffer)[0]).toBe(42);

		Atomics.store(new Int32Array(memory.buffer), 0, 7);
		expect(first.get()).toBe(7);
		expect(second.get()).toBe(7);
	});
});
