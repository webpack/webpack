import value from "./unrelated";

it("should keep providing the shared module", () =>
	import("package").then(async ({ default: pkg }) => {
		expect(value).toBe(Number(WATCH_STEP));
		await __webpack_init_sharing__("default");
		expect(pkg).toBe("package");
		expect(__webpack_share_scopes__.default.package["1.2.3"]).toBeTypeOf(
			"object"
		);
	}));
