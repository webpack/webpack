const load = name => import(`pkg/lang/${name}`);

it("should load the files a package exports below the directory", async () => {
	expect((await load("a")).default).toBe("es a");
	expect((await load("nested/c")).default).toBe("es nested/c");
	expect((await load("main")).default).toBe("index");
});

it("should not load what a static import can not load", async () => {
	for (const name of ["internal/secret", "a.js", "unmapped", "missing"]) {
		await expect(load(name)).rejects.toThrow(/Cannot find module/);
	}
});

it("should use the conditions of require", () => {
	const context = require.context("pkg/lang", true);
	expect(context.keys().sort()).toEqual(["./a", "./b", "./main", "./nested/c"]);
	expect(context("./a")).toBe("cjs a");
	const name = "b";
	expect(require(`pkg/lang/${name}`)).toBe("cjs b");
});

it("should support a trailing slash, recursive and the regexp", () => {
	expect(require.context("pkg/lang/", false).keys().sort()).toEqual(["./a", "./b", "./main"]);
	expect(require.context("pkg/lang", true, /^\.\/[ab]$/).keys().sort()).toEqual(["./a", "./b"]);
});

it("should support import.meta.webpackContext", () => {
	expect(import.meta.webpackContext("pkg/lang", { recursive: false }).keys().sort()).toEqual(["./a", "./b", "./main"]);
});

it("should apply webpackInclude and webpackExclude to the files", async () => {
	const include = name => import(/* webpackInclude: /es.a\.js$/ */ `pkg/lang/${name}`);
	expect((await include("a")).default).toBe("es a");
	await expect(include("b")).rejects.toThrow(/Cannot find module/);
	await expect(include("main")).rejects.toThrow(/Cannot find module/);
	const exclude = name => import(/* webpackExclude: /es.a\.js$/ */ `pkg/lang/${name}`);
	await expect(exclude("a")).rejects.toThrow(/Cannot find module/);
	expect((await exclude("b")).default).toBe("es b");
});

it("should support the root of a package and several wildcards in a target", () => {
	const keys = require.context("pkg", true).keys().sort();
	expect(keys).toEqual(["./lang/a", "./lang/b", "./lang/main", "./lang/nested/c", "./r", "./twice/x"]);
	expect(require.context("pkg/twice", true)("./x")).toBe("twice x");
});

it("should support a package that exports single files only", () => {
	const context = require.context("plain", true);
	expect(context.keys()).toEqual(["./only"]);
	expect(context("./only")).toBe("plain");
});

it("should support the imports field", () => {
	const name = "js";
	expect(require(`#lang/${name}`)).toBe("imports js");
	const context = require.context("#lang", true);
	expect(context.keys().sort()).toEqual(["./js", "./ts"]);
	expect(context("./ts")).toBe("imports ts");
	expect(require.context("#pkg/lang", true)("./a")).toBe("cjs a");
});

it("should support aliases", () => {
	expect(require.context("alias", true)("./a")).toBe("cjs a");
	expect(require.context("directory", true)("./a")).toBe("cjs a");
	const several = require.context("several", true);
	expect(several.keys().sort()).toEqual(["./a", "./b", "./main", "./nested/c"]);
	expect(several("./b")).toBe("cjs b");
});

it("should fall back from a directory to a package in an alias", () => {
	const context = require.context("mixed", true);
	expect(context.keys()).toContain("./a.js");
	expect(context("./a")).toBe("cjs a");
	expect(context("./only")).toBe("plain");
	const mapped = require.context("fallback", true);
	expect(mapped.keys().sort()).toEqual(["./a", "./b", "./js", "./js.js", "./main", "./nested/c", "./ts", "./ts.ts"]);
	expect(mapped("./js")).toBe("imports js");
	expect(mapped("./b")).toBe("cjs b");
});

it("should not take a file of the directory the filters reject from the package", async () => {
	const load = name => import(/* webpackExclude: /src.lang/ */ `overlapping/${name}`);
	await expect(load("js")).rejects.toThrow(/Cannot find module/);
	expect((await load("only")).default).toBe("overlap only");
	const include = name => import(/* webpackInclude: /overlap/ */ `overlapping/${name}`);
	await expect(include("js")).rejects.toThrow(/Cannot find module/);
	expect((await include("only")).default).toBe("overlap only");
});

it("should find a single file the search skips", () => {
	const context = require.context("hidden", true);
	expect(context.keys().sort()).toEqual(["./a", "./public"]);
	expect(context("./public")).toBe("hidden");
});

it("should apply ContextExclusionPlugin to single files and patterns", () => {
	expect(require.context("excluded", true).keys()).toEqual(["./kept"]);
});

it("should pass loaders and the query on to each element", () => {
	const name = "main";
	expect(require(`./loader!pkg/lang/${name}`)).toBe("index loader");
});

it("should find a file whose name is the text after the wildcard", () => {
	const context = require.context("suffix/a", true);
	expect(context.keys().sort()).toEqual(["./index.js", "./my-index.js"]);
	expect(context("./index.js")).toBe("suffix a/index");
	const name = "index.js";
	expect(require(`suffix/a/${name}`)).toBe("suffix a/index");
	expect(require.context("#suffix/a", true).keys().sort()).toEqual(["./index.js", "./my-index.js"]);
});

it("should keep exact mappings that spell the end of a wildcard", async () => {
	const explicit = require.context("suffix/explicit", false);
	const hidden = require.context("suffix/hidden", false);
	expect(explicit.keys().sort()).toEqual(["./index.js", "./my-index.js"]);
	expect(hidden.keys().sort()).toEqual(["./index.js", "./my-index.js"]);
	expect(require("suffix/explicit/index.js")).toBe("explicit");
	expect(require("suffix/hidden/index.js")).toBe("hidden exact");
	expect(explicit("./index.js")).toBe("explicit");
	expect(hidden("./index.js")).toBe("hidden exact");
	const load = name => import(`suffix/explicit/${name}`);
	expect((await load("index.js")).default).toBe("explicit");
	expect((await load("my-index.js")).default).toBe("explicit wildcard");
});

it("should not look for a file named like the extension", () => {
	// A missing file would be a warning
	expect(require.context("extension/lang", true).keys().sort()).toEqual(["./$$.js", "./a.js"]);
});

it("should keep dollar signs of a file name", () => {
	const name = "$$";
	expect(require(`extension/lang/${name}.js`)).toBe("dollar");
});

it("should use the directory a plugin chooses instead", () => {
	const context = require.context("replaced", true);
	expect(context.keys()).toContain("./b.js");
	expect(context("./b.js")).toBe("other b");
});
