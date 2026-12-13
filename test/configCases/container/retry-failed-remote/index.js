"use strict";

const fs = __non_webpack_require__("fs");
const path = __non_webpack_require__("path");
const oldWarn = console.warn;
const warnings = /** @type {string[]} */ ([]);

beforeEach(() => {
	warnings.length = 0;
	console.warn = (m) => warnings.push(m);
});

afterEach(() => {
	console.warn = oldWarn;
	for (const warning of warnings) expect(warning).toMatch(/ENOENT/);
});

it("should reject again when a missing remote module is imported again", async () => {
	const error = expect.objectContaining({
		message:
			'Module "./missing" does not exist in container.\nwhile loading "./missing" from webpack/container/reference/remote'
	});
	await expect(import("remote/missing")).rejects.toEqual(error);
	await expect(import("remote/missing")).rejects.toEqual(error);
});

it("should reject concurrent imports of a missing remote module", async () => {
	const outcomes = await Promise.all([
		import("remote/absent").then(() => "resolved", () => "rejected"),
		import("remote/absent").then(() => "resolved", () => "rejected")
	]);
	expect(outcomes).toEqual(["rejected", "rejected"]);
});

it("should reject again when the remote container itself is missing", async () => {
	const error =
		/while loading "\.\/module" from webpack\/container\/reference\/invalid/;
	await expect(import("invalid/module")).rejects.toThrow(error);
	await expect(import("invalid/module")).rejects.toThrow(error);
});

it("should still load an existing remote module after a failed import", async () => {
	await expect(import("remote/gone")).rejects.toThrow(
		/does not exist in container/
	);
	const { value } = await import("remote/module");
	expect(value).toBe(42);
});

it("should load a remote module on the next import once its chunk is back", async () => {
	const chunk = path.join(__dirname, "recover_js.js");
	const hidden = `${chunk}.hidden`;
	fs.renameSync(chunk, hidden);
	try {
		await expect(import("remote/recover")).rejects.toThrow(/ENOENT/);
	} finally {
		fs.renameSync(hidden, chunk);
	}
	const { value } = await import("remote/recover");
	expect(value).toBe(43);
});
