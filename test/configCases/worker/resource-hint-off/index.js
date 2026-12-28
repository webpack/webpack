// Referenced so the worker chunk exists, never started. Kept on a global, or a
// minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL(/* webpackPreload: true */ "./worker.js", import.meta.url)));

it("should emit no hint where the configuration switches every one off", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.js"),
		"utf8"
	);
	// Needles built at runtime so the assertions don't self-match this file's source.
	const preload = `${"__webpack_require__"}.LA`;
	const prefetch = `${"__webpack_require__"}.PA`;

	// `initial: "none"` is a hard off switch - no `<link>` anywhere - so the magic
	// comment on the worker cannot put one in the DOM either.
	expect(bundle).not.toContain(`${preload}(`);
	expect(bundle).not.toContain(`${prefetch}(`);
});
