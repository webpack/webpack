"use strict";

const { glob } = require("../../").util;

describe("webpack.util.glob", () => {
	describe("compile", () => {
		it("ORs the patterns and subtracts a `!` pattern", () => {
			const match = glob.compile(["/app/src/**/*.js", "!/app/src/vendor/**"]);
			expect(match("/app/src/a/b.js")).toBe(true);
			expect(match("/app/src/vendor/b.js")).toBe(false);
			expect(match("/app/lib/b.js")).toBe(false);
		});

		it("reads `\\` as a separator in patterns and paths", () => {
			const match = glob.compile("C:\\app\\src\\*.js");
			expect(match("C:\\app\\src\\a.js")).toBe(true);
			expect(match("C:/app/src/a.js")).toBe(true);
		});

		it("takes one pattern and a case option", () => {
			expect(glob.compile("/App/*.js")("/app/a.js")).toBe(false);
			expect(
				glob.compile("/App/*.js", { caseSensitive: false })("/app/a.js")
			).toBe(true);
		});

		it("throws for a pattern it can't compile", () => {
			const pattern = "{a,b}".repeat(20);
			expect(() => glob.compile(pattern)).toThrow(
				`Invalid glob pattern: ${pattern}`
			);
		});
	});

	describe("escape", () => {
		it("matches the path literally", () => {
			const directory = "/app/a[1]/{x,y}/@(z)/*?";
			expect(glob.escape(directory)).toBe("/app/a[[]1]/[{]x,y}/@[(]z)/[*][?]");
			const match = glob.compile(`${glob.escape(directory)}/*.js`);
			expect(match(`${directory}/b.js`)).toBe(true);
			expect(match("/app/a1/x/z/ab/b.js")).toBe(false);
		});

		it("keeps a leading `!` from negating", () => {
			expect(glob.escape("!a")).toBe("./!a");
			expect(glob.compile(["/x/*", glob.escape("!a")])("/y/!a")).toBe(true);
		});
	});

	describe("scan", () => {
		it.each([
			["src/**/*.js", "src", "**/*.js"],
			["*.js", "", "*.js"],
			["/*.js", "/", "*.js"],
			["src/a.js", "src/a.js", ""],
			["C:\\app\\src\\**\\*.js", "C:/app/src", "**/*.js"],
			["C:/*.js", "C:/", "*.js"],
			["/app/[ab].js", "/app", "[ab].js"],
			["/app/[!a].js", "/app", "[!a].js"],
			["/app/b!(c)", "/app", "b!(c)"],
			["/app/+(c)/d", "/app", "+(c)/d"],
			["/app/{a,b}/c", "/app", "{a,b}/c"],
			["/app/a?", "/app", "a?"],
			["/a/b/**/../c/d.js", "/a", "b/**/../c/d.js"],
			["/a/b/*/x/../../c.js", "/a/b", "*/x/../../c.js"],
			["/a/b/*/**/../../c.js", "/a", "b/*/**/../../c.js"],
			["src/**/../shared/*.txt", "", "src/**/../shared/*.txt"],
			["/a/**/../../c.js", "/", "a/**/../../c.js"],
			["C:/a/**/../c.js", "C:/", "a/**/../c.js"],
			["C:/a/*/../c.js", "C:/a", "*/../c.js"],
			["/a/b/{**,x}/../c/d.js", "/a", "b/{**,x}/../c/d.js"],
			["/x/y/../z/*.js", "/x/z", "*.js"],
			["/x/y/../z/**/../../c.js", "/", "x/z/**/../../c.js"],
			["/a/../*.js", "/", "*.js"],
			["a/../*.js", "", "*.js"],
			["C:/a/../*.js", "C:/", "*.js"],
			["//server/share/a/../*.js", "//server/share", "*.js"],
			["/a/b/{Z..a}/../c/d.js", "/a", "b/{Z..a}/../c/d.js"],
			["/a/b/**/{.,x}./c/d.js", "/a", "b/**/{.,x}./c/d.js"]
		])("splits %j", (pattern, base, rest) => {
			expect(glob.scan(pattern)).toEqual({ base, glob: rest });
		});

		it("returns a base every path the pattern matches sits under", () => {
			const pattern = "/a/b/**/../c/d.js";
			const { base } = glob.scan(pattern);
			expect(glob.compile(pattern)("/a/c/d.js")).toBe(true);
			expect("/a/c/d.js".startsWith(`${base}/`)).toBe(true);
		});

		it("reads an escaped character as part of the base", () => {
			const directory = "/app/a[1]/{x}";
			expect(glob.scan(`${glob.escape(directory)}/*.js`)).toEqual({
				base: directory,
				glob: "*.js"
			});
			expect(glob.scan(glob.escape(directory))).toEqual({
				base: directory,
				glob: ""
			});
		});
	});
});
