it("should read a request in a cached remote module as a file name, not a loader request", () =>
	expect(import("http://localhost:9990/remote.js")).rejects.toThrow(
		/Cannot find module/
	));

it("should read a request of a remote module as a file name after createRequire moved its context", () =>
	expect(import("http://localhost:9990/create-require.js")).rejects.toThrow(
		/Cannot find module/
	));

it("should read a request of a cached remote module as a file name after createRequire moved its context", () =>
	expect(
		import("remote-cache/http_localhost_9990/create-require_6c6b760b592b1c4bf8b0.js")
	).rejects.toThrow(/Cannot find module/));

it("should read a webpackContext request in a cached remote module as a file name, not a loader request", () =>
	expect(
		import("remote-cache/http_localhost_9990/context-request.js")
	).rejects.toThrow(/Cannot find module/));

it("should read a webpackContext request in a remote module fetched over http as a file name, not a loader request", () =>
	expect(import("http://localhost:9990/context-http.js")).rejects.toThrow(
		/Cannot find module/
	));

it("should read a context request as a file name after createRequire moved a remote module's context out of the cache", () =>
	expect(
		import(
			"remote-cache/http_localhost_9990/create-require-context.js"
		)
	).rejects.toThrow(/Cannot find module/));

it("should read a request as a file name in a cache subdirectory whose name starts with two dots", () =>
	expect(import("remote-cache/..pkg/request.js")).rejects.toThrow(
		/Cannot find module/
	));
