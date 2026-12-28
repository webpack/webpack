it("should keep the options of the first entrypoint in the shared runtime", () => {
	expect(__webpack_base_uri__).toBe("https://a.example/app/");
	expect(__webpack_public_path__).toBe("/a/");
});
