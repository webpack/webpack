it("should load a chunk when a cross-origin frame is named trustedTypes", function () {
	// a cross-origin frame allows reading `window`, while other reads throw
	const frame = new Proxy(
		{},
		{
			get(target, key) {
				if (key === "window") return frame;
				throw new Error(`SecurityError: blocked reading ${String(key)}`);
			}
		}
	);
	window.trustedTypes = frame;

	const promise = import("./empty" /* webpackChunkName: "named-frame" */);

	var script = document.head._children.pop();
	__non_webpack_require__("./named-frame.web.js");
	expect(script.src).toBe("https://test.cases/path/named-frame.web.js");

	return promise.finally(() => {
		delete window.trustedTypes;
	});
});
