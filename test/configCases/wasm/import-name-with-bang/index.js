it("should read a '!' in a wasm import name as part of the file name", () =>
	import("./wasm.wat").then((wasm) => {
		expect(wasm.run()).toBe(42);
	}));

it("should read a '!' in the import name of a re-exported global as part of the file name", () =>
	import("./global.wat").then((wasm) => {
		// Without WebAssembly.Global the export is the plain value
		expect(WebAssembly.Global ? wasm.value.value : wasm.value).toBe(5);
	}));
