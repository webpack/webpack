// `process` is no global for a web target; the runner's `require` still has it.
const MINIMIZE = __non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE;

it("should work css modules and composes", async () => {
	const styles = await import(/* webpackChunkName: "composes-async-1" */ "./composes-async-1.modules.css");
	const styles1 = await import(/* webpackChunkName: "composes-async-2" */ "./composes-async-2.modules.css");

	expect(styles).toMatchSnapshot();
	expect(styles1).toMatchSnapshot();

	const links = [...document.getElementsByTagName("link")];

	// The snapshot is of unminified output.
	if (!MINIMIZE) {
		expect(links.filter((item) => /composes-async/.test(item.href)).map((item) => item.sheet.css)).toMatchSnapshot();
	}
});

