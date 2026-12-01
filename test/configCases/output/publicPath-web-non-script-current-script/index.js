/**
 * @param {object} element the value of `document.currentScript`
 * @param {string} bundle the bundle to start
 * @returns {() => void} starts the bundle
 */
const startWithCurrentScript = (element, bundle) => () => {
	Object.defineProperty(document, "currentScript", {
		configurable: true,
		get: () => element,
		set: () => {}
	});
	// another script on the page that a scan would pick
	const other = document.createElement("script");
	other.src = "https://other.test/x.js";
	document.head.appendChild(other);
	try {
		__non_webpack_require__(bundle);
	} finally {
		delete document.currentScript;
		document.head.removeChild(other);
	}
};

/**
 * @param {object | null} element the value of `document.currentScript`
 * @param {string} bundle a bundle not started yet
 * @returns {string} the public path the bundle computed
 */
const publicPathWith = (element, bundle) => {
	startWithCurrentScript(element, bundle)();
	const result = globalThis.__decoyPublicPath;
	delete globalThis.__decoyPublicPath;
	return result;
};

it("should use the base url, not the page's scripts, when currentScript is null", () => {
	expect(publicPathWith(null, "./null.js")).toBe("https://test.cases/path/");
});

it("should use the base url when currentScript is an image", () => {
	const image = { tagName: "IMG", src: "https://other.test/image.png" };
	expect(publicPathWith(image, "./image.js")).toBe("https://test.cases/path/");
});

it("should not throw a type error when currentScript has no string tagName", () => {
	const control = document.createElement("input");
	const form = { tagName: control, src: control };
	expect(publicPathWith(form, "./form.js")).toBe("https://test.cases/path/");
});
