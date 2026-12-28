function lowered(user) {
	var _a;
	var name =
		user === null || user === void 0
			? void 0
			: (_a = user.profile) === null || _a === void 0
				? void 0
				: _a.name;
	return name !== null && name !== void 0 ? name : "anonymous";
}

it("should read a lowered optional chain", () => {
	expect(lowered({ profile: { name: "webpack" } })).toBe("webpack");
	expect(lowered({ profile: null })).toBe("anonymous");
	expect(lowered(null)).toBe("anonymous");
});
