__webpack_public_path__ = "https://worker.example.com/";

const worker = new Worker(new URL("./the-worker.js", import.meta.url), {
	type: "module"
});

const hinted = new Worker(
	new URL(/* webpackPreload: true */ "./hinted-worker.js", import.meta.url),
	{ type: "module" }
);

it("should spell the settled value in the worker url", () => {
	expect(readBundle("bundle0.mjs")).toContain(
		`"https://worker.example.com/the-worker_js.worker${".mjs"}"`
	);
	worker.terminate();
});

it("should spell the settled value in the worker's resource hint", () => {
	// The hint's href goes through the same url as the worker itself, so it names
	// the value the runtime settled on rather than the configured host.
	expect(readBundle("bundle0.mjs")).toContain(
		`"https://worker.example.com/hinted-worker_js.worker${".mjs"}", import.meta.url).href, "script"`
	);
	hinted.terminate();
});
