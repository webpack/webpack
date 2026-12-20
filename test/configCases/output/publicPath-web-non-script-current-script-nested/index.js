/**
 * @param {object | null} element the value of `document.currentScript`
 * @param {string} bundle a bundle not started yet
 * @returns {string} the public path the bundle computed
 */
const publicPathWith = (element, bundle) => {
	Object.defineProperty(document, "currentScript", {
		configurable: true,
		get: () => element,
		set: () => {}
	});
	try {
		__non_webpack_require__(bundle);
	} finally {
		delete document.currentScript;
	}
	const result = global.__decoyPublicPath;
	delete global.__decoyPublicPath;
	return result;
};

it("should not step out of the base url's directory for a nested filename", () => {
	expect(publicPathWith(null, "./null.js")).toBe("https://test.cases/path/");
});

it("should step from the script's directory to the output root", () => {
	const script = { tagName: "SCRIPT", src: "https://test.cases/path/js/x.js" };
	expect(publicPathWith(script, "./script.js")).toBe(
		"https://test.cases/path/js/../"
	);
});
