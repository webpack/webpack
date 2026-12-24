__webpack_public_path__ = "https://worker.example.com/";

const worker = new Worker(new URL("./the-worker.js", import.meta.url), {
	type: "module"
});

it("should spell the settled value in the worker url", () => {
	expect(readBundle("bundle0.mjs")).toContain(
		`"https://worker.example.com/the-worker_js.worker${".mjs"}"`
	);
	worker.terminate();
});
