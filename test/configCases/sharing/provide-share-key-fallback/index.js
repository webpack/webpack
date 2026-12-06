if (Math.random() < 0) {
	require("pkg-obj");
	require("pkg-arr");
	require("pkg-str");
	require("pkg-explicit");
	require("prefix/a");
}

it("should default shareKey to the property name for object configs", async () => {
	await __webpack_init_sharing__("default");
	const scope = __webpack_share_scopes__.default;
	expect(Object.keys(scope).sort()).toEqual([
		"custom-key",
		"pkg-arr",
		"pkg-obj",
		"pkg-str",
		"prefix/a"
	]);

	const objFactory = await scope["pkg-obj"]["1.0.0"].get();
	expect(objFactory().default).toBe("obj");

	const arrFactory = await scope["pkg-arr"]["1.1.0"].get();
	expect(arrFactory().default).toBe("arr");
	expect(scope["pkg-arr"]["1.1.0"].eager).toBe(true);

	const prefixFactory = await scope["prefix/a"]["2.0.0"].get();
	expect(prefixFactory().default).toBe("prefix-a");

	const strFactory = await scope["pkg-str"]["1.2.0"].get();
	expect(strFactory().default).toBe("str");

	const explicitFactory = await scope["custom-key"]["3.0.0"].get();
	expect(explicitFactory().default).toBe("explicit");
});
