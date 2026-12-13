/**
 * @param {string} name what the chunk name holds
 * @param {() => Promise<{ default: number }>} load the import
 */
const lazyChunk = (name, load) =>
	it(`should load a lazy chunk whose name holds ${name}`, () =>
		load().then((module) => {
			expect(module.default).toBe(42);
		}));

lazyChunk("a space and a percent sign", () =>
	import(/* webpackChunkName: "a b%41" */ "./value")
);
lazyChunk("a quote and a non-ASCII letter", () =>
	import(/* webpackChunkName: "it's ü" */ "./value?quote")
);
if (COLON) {
	lazyChunk("a colon", () =>
		import(/* webpackChunkName: "it:x" */ "./value?colon")
	);
}
lazyChunk("a query and a fragment delimiter", () =>
	import(/* webpackChunkName: "q?x#y" */ "./value?delimiters")
);
lazyChunk("repeated slashes", () =>
	import(/* webpackChunkName: "s//t" */ "./value?slashes")
);
lazyChunk("a line separator", () =>
	import(/* webpackChunkName: "l s" */ "./value?separator")
);
lazyChunk("a leading slash", () =>
	import(/* webpackChunkName: "/lead" */ "./value?leading")
);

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

if (WORKER) {
	it("should start a worker that loads a lazy chunk of its own", async () => {
		const worker = new Worker(new URL("./worker.js", import.meta.url), {
			name: "w%41 b"
		});
		worker.postMessage("value");
		const result = await new Promise((resolve) => {
			worker.onmessage = (event) => resolve(event.data);
		});
		expect(result).toBe("value 42");
		await worker.terminate();
	});
}
