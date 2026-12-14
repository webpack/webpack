import "./style.css";

const hasDocument = typeof document !== "undefined";

it("exposes the collected styles as a string", () => {
	expect(typeof __webpack_css_server_styles__).toBe("string");
});

it("returns the styles collected while rendering without a DOM", () => {
	if (hasDocument) {
		// styles went into the document, so nothing was collected for the server
		expect(__webpack_css_server_styles__).toBe("");
	} else {
		expect(__webpack_css_server_styles__).toMatch(/color:\s*(?:rebeccapurple|#639)/);
	}
});

it("escapes a closing style tag so the styles stay inside a <style> element", () => {
	if (hasDocument) return;
	expect(__webpack_css_server_styles__).not.toMatch(/<\/style/i);
	expect(__webpack_css_server_styles__).toMatch(
		/content:\s*"<\\\/style>\.x\{color:red\}"/
	);
});
