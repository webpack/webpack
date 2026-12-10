import "./style.css";

it("should handle HMR for exportType style", function (done) {
	const styles = window.document.getElementsByTagName("style");
	expect(styles.length).toBeGreaterThan(0);
	const styleElement = styles[styles.length - 1];
	expect(styleElement.nodeName).toBe("STYLE");
	expect(styleElement.textContent).toMatch(/color:\s*red\b/);
	expect(styleElement.textContent).toMatch(/background-color:\s*blue\b/);
	expect(styleElement.textContent).toMatch(/padding:\s*10px\b/);

	const styleElement2 = styles[styles.length - 2];
	expect(styleElement2.textContent).toMatch(/background-color:\s*red\b/);

	const originalTextContent = styleElement.textContent;

	NEXT(require("../../update")(done, true, () => {
		const styles = window.document.getElementsByTagName("style");
		const updatedStyleElement = styles[styles.length - 1];
		expect(updatedStyleElement.textContent).toMatch(/color:\s*green\b/);
		expect(updatedStyleElement.textContent).toMatch(/background-color:\s*(?:yellow|#ff0)\b/);
		expect(updatedStyleElement.textContent).toMatch(/padding:\s*20px\b/);
		expect(updatedStyleElement.textContent).not.toBe(originalTextContent);

		const updatedStyleElement2 = styles[styles.length - 2];
		expect(updatedStyleElement2).toBeUndefined();
		done();
	}));
});

module.hot.accept();

