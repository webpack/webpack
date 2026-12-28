import value from "./unrelated";

it("should provide and consume the shared module", () =>
	import("package").then(({ default: pkg }) => {
		expect(value).toBe(Number(WATCH_STEP));
		expect(pkg).toBe(WATCH_STEP < 2 ? "package" : "changed");
		expect(__webpack_share_scopes__.default.package["1.2.3"]).toBeTypeOf(
			"object"
		);
	}));
