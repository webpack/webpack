it("should keep the source and flags when cloning a context regexp", () => {
	const context = require.context("./locales", false, new RegExp(/\.JS$/i));
	expect(context.keys()).toEqual(["./en.js"]);
});

it("should allow overriding a cloned context regexp's flags", () => {
	const insensitive = require.context(
		"./locales",
		false,
		new RegExp(/\.JS$/, "i")
	);
	const sensitive = require.context(
		"./locales",
		false,
		new RegExp(/\.JS$/i, "")
	);
	expect(insensitive.keys()).toEqual(["./en.js"]);
	expect(sensitive.keys()).toEqual([]);
});

it("should accept an undefined pattern with explicit flags", () => {
	const context = require.context(
		"./locales",
		false,
		new RegExp(undefined, "i")
	);
	expect(context.keys().sort()).toEqual(["./en", "./en.js"]);
});

it("should leave an invalid pattern to throw at runtime", () => {
	const build = (source) => {
		if (new RegExp(source)) return true;
	};
	const constant = () => {
		if (new RegExp("(")) return true;
	};
	expect(build("a")).toBe(true);
	expect(constant).toThrow(SyntaxError);
});
