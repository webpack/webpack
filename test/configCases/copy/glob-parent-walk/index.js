const fs = require("fs");
const path = require("path");

const read = (name) => fs.readFileSync(path.resolve(__dirname, name), "utf-8");

const exists = (name) => fs.existsSync(path.resolve(__dirname, name));

const copied = (prefix) =>
	__STATS__.assets
		.map((asset) => asset.name)
		.filter((name) => name.startsWith(`${prefix}/`))
		.sort();

it("should climb out of an ignored directory without reading it", () => {
	expect(copied("ignore-prune")).toEqual([
		"ignore-prune/assets/.hidden/h.txt",
		"ignore-prune/assets/keep.txt",
		"ignore-prune/keep.txt",
		"ignore-prune/top.txt"
	]);
});

it("should name what a folded '*/..' copies from the folded base", () => {
	expect(read("fold/deep.txt")).toBe("deep");
	expect(exists("fold/sub/deep.txt")).toBe(false);
});

it("should not fold a brace alternative offering '**' before a '..'", () => {
	expect(copied("brace-fold")).toEqual(["brace-fold/.hidden/h.txt"]);
});

it("should climb a '..' a brace expands to", () => {
	expect(copied("brace-parent")).toEqual([
		"brace-parent/keep.txt",
		"brace-parent/private/nested/secret.txt"
	]);
});

it("should glob a '**/..' even when the path it folds to exists", () => {
	expect(copied("both")).toEqual(["both/assets/keep.txt", "both/keep.txt"]);
});

it("should not climb out of a directory that does not exist", () => {
	expect(copied("missing")).toEqual([]);
});

it("should fold a '**/..' in 'ignore' as text", () => {
	expect(read("ignore-walk/keep.txt")).toBe("keep");
	expect(exists("ignore-walk/sub/deep.txt")).toBe(false);
});

it("should keep what climbs above an explicit context inside the output", () => {
	expect(copied("context-climb")).toEqual([
		"context-climb/assets/.hidden/h.txt",
		"context-climb/assets/keep.txt",
		"context-climb/assets/private/nested/secret.txt",
		"context-climb/keep.txt",
		"context-climb/top.txt"
	]);
	expect(
		__STATS__.assets.filter((asset) => asset.name.includes(".."))
	).toEqual([]);
});

it("should climb above a context whose name starts with two dots", () => {
	expect(copied("dots-climb")).toEqual(["dots-climb/top.txt"]);
	expect(read("dots-climb/top.txt")).toBe("climbed");
});

it("should walk a subtree a leading '**' covers once", () => {
	expect(copied("chain")).toEqual([
		"chain/a.txt",
		"chain/d1/d2/d3/d4/d5/d6/f.txt"
	]);
	// 7 directories, each listed once by `**` and once by the walk
	expect(JSON.parse(read("reads.json")).chain).toBeLessThanOrEqual(14);
});

it("should walk a dot directory a leading '**' does not enter", () => {
	expect(copied("dot-walk")).toEqual([
		"dot-walk/.hidden/h.txt",
		"dot-walk/keep.txt",
		"dot-walk/private/nested/secret.txt",
		"dot-walk/sub/deep.txt"
	]);
});

it("should not read below the depth 'deep' allows", () => {
	expect(copied("deep-bound")).toEqual([
		"deep-bound/keep.txt",
		"deep-bound/top.txt"
	]);
	// `wide` itself is listed to see whether `**` enters a directory there
	expect(JSON.parse(read("reads.json")).wide).toBe(1);
});

it("should stop an 'ignore' climbing past the root at the root", () => {
	if (process.platform === "win32") return;
	expect(read("past-root/sub/deep.txt")).toBe("deep");
	expect(exists("past-root/keep.txt")).toBe(false);
});
