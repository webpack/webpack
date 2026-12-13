it("should load a lazy chunk whose name holds a space and a percent sign", () =>
	import(/* webpackChunkName: "a b%41" */ "./value").then((module) => {
		expect(module.default).toBe(42);
	}));

it("should load a lazy chunk whose name holds a quote and a colon", () =>
	import(/* webpackChunkName: "it's ü:x" */ "./value?other").then(
		(module) => {
			expect(module.default).toBe(42);
		}
	));

it("should load a WebAssembly module", () =>
	import("./add.wat").then((module) => {
		expect(module.add(1, 2)).toBe(3);
	}));

if (CSS) {
	it("should load a stylesheet chunk", () =>
		import(/* webpackChunkName: "c%42" */ "./styled").then((module) => {
			expect(module.default).toBe("styled");
			const link = Array.from(document.getElementsByTagName("link")).find(
				(link) => /c%2542/.test(link.href)
			);
			expect(link).toBeDefined();
			expect(link.sheet.css).toContain(".file-reference-matrix");
		}));
}
