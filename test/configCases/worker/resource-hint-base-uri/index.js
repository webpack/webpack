// Referenced so the worker chunk exists, never started: the url names the base the
// entry set. Kept on a global, or a minimizer drops it.
const spawn = (globalThis.spawnWorker = () =>
	new Worker(new URL(/* webpackPreload: true */ "./worker.js", import.meta.url)));

it("should hint the url the worker is fetched from, not the one the document base names", () => {
	expect(typeof spawn).toBe("function");

	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.js"),
		"utf8"
	);
	// Needles built at runtime so the assertions don't self-match this file's source.
	const preload = `${"__webpack_require__"}.LA`;
	const baseURI = `${"__webpack_require__"}.b`;
	const chunkFilename = `${"__webpack_require__"}.u`;

	// The helper writes `link.href`, which the document base resolves, so the href it
	// is handed has to be read against the base the worker url is read against.
	expect(bundle).toContain(
		`${preload}(new URL("workers/" + ${chunkFilename}("worker_js"), ${baseURI}).href`
	);
	expect(bundle).toContain(`${baseURI} = "https://base.example.com/app/"`);
});

it("should install the hash helper the worker chunk name asks for", () => {
	const bundle = fs.readFileSync(
		path.join(__STATS__.outputPath, "bundle0.js"),
		"utf8"
	);

	// Only the worker chunk name spells the hash, and the runtime form asks the
	// filename helper for it, so the hash helper has to be installed for it.
	expect(bundle).toMatch(/__webpack_require__\.h = \(\) =>/);
});
