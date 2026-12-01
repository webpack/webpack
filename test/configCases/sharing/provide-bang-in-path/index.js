import value from "lib";

it("should provide a module whose resolved path holds a '!'", async () => {
	expect(value).toBe("lib");
	await __webpack_init_sharing__("default");
	const factory = await __webpack_share_scopes__.default.lib["1.0.0"].get();
	expect(factory().default).toBe("lib");
});
