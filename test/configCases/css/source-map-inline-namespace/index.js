import css from "./shared.css";

it("should load CSS as text in every entry", async () => {
	expect(String(css)).toContain(".shared");
	const { default: asyncCss } = await import(
		/* webpackChunkName: "lazy" */ "./async.js"
	);
	expect(asyncCss).toContain(".async");
});
