const fs = require("fs");
const path = require("path");

const read = (name) => fs.readFileSync(path.resolve(__dirname, name), "utf-8");

const exists = (name) => fs.existsSync(path.resolve(__dirname, name));

it("should follow a symlink to a directory", () => {
	expect(read("real/a.txt")).toBe("a");
	expect(read("link/a.txt")).toBe("a");
});

it("should stop where a symlink points back at a directory it walked", () => {
	expect(exists("real/loop/real/a.txt")).toBe(false);
	expect(exists("link/loop/real/a.txt")).toBe(false);
});

it("should copy a symlink as a symlink when 'followSymlinks' is false", () => {
	const link = path.resolve(__dirname, "no-follow/relative.txt");

	expect(fs.lstatSync(link).isSymbolicLink()).toBe(true);
	// the link is copied as it is written, so it points inside the output
	expect(fs.readlinkSync(link)).toBe(path.join("real", "a.txt"));
	expect(read("no-follow/relative.txt")).toBe("a");
});

it("should copy a symlink to a directory as a symlink", () => {
	const link = path.resolve(__dirname, "no-follow/link");

	expect(fs.lstatSync(link).isSymbolicLink()).toBe(true);
	expect(read("no-follow/real/a.txt")).toBe("a");
});

it("should copy nothing from below a symlink it copied as a link", () => {
	const copied = __STATS__.assets
		.map((asset) => asset.name)
		.filter((name) => name.startsWith("no-follow/"));

	expect(copied.sort()).toEqual([
		"no-follow/link",
		"no-follow/real/a.txt",
		"no-follow/real/loop",
		"no-follow/relative.txt"
	]);
});

it("should copy a 'from' naming a file symlink as a link when not following", () => {
	const link = path.resolve(__dirname, "named-link/relative.txt");

	expect(fs.lstatSync(link).isSymbolicLink()).toBe(true);
	expect(fs.readlinkSync(link)).toBe(path.join("real", "a.txt"));
	const asset = __STATS__.assets.find(
		(asset) => asset.name === "named-link/relative.txt"
	);
	expect(asset.info.symlink).toBeDefined();
});

it("should copy what a 'from' naming a file symlink points at when following", () => {
	const file = path.resolve(__dirname, "named-followed/relative.txt");

	expect(fs.lstatSync(file).isSymbolicLink()).toBe(false);
	expect(read("named-followed/relative.txt")).toBe("a");
});

it("should skip a link 'ignore' names when not following", () => {
	expect(exists("ignored-link/relative.txt")).toBe(false);
	expect(read("ignored-link/real/a.txt")).toBe("a");
});

it("should climb a '..' out of a symlinked directory without looping", () => {
	const copied = __STATS__.assets
		.map((asset) => asset.name)
		.filter((name) => name.startsWith("parent-link/"));

	expect(copied).toEqual(["parent-link/symlink-source/real/a.txt"]);
});

it("should climb a '..' out of each link to one directory", () => {
	const copied = __STATS__.assets
		.map((asset) => asset.name)
		.filter((name) => name.startsWith("alias-parent/"));

	expect(copied.sort()).toEqual(["alias-parent/a/x.txt", "alias-parent/b/y.txt"]);
});

it("should keep each link a walk covering another one reaches", () => {
	const copied = __STATS__.assets
		.map((asset) => asset.name)
		.filter((name) => name.startsWith("alias-overlap/"));

	expect(copied.sort()).toEqual([
		"alias-overlap/a/link/s.md",
		"alias-overlap/b/link/s.md",
		"alias-overlap/shared/s.md"
	]);
});

it("should stop each walk at a link back to a directory above it", () => {
	const copied = __STATS__.assets
		.map((asset) => asset.name)
		.filter((name) => name.startsWith("cycle-parent/"));

	expect(copied.sort()).toEqual([
		"cycle-parent/assets/file.txt",
		"cycle-parent/target/back/file.txt"
	]);
});

it("should climb a '..' out of a link leading back", () => {
	const copied = __STATS__.assets
		.map((asset) => asset.name)
		.filter((name) => name.startsWith("loop-parent/"));

	expect(copied.sort()).toEqual([
		"loop-parent/real/a.txt",
		"loop-parent/relative.txt"
	]);
});

it("should copy a directory through each link to it", () => {
	const copied = __STATS__.assets
		.map((asset) => asset.name)
		.filter((name) => name.startsWith("alias-all/"));

	expect(copied.sort()).toEqual([
		"alias-all/a/link/s.md",
		"alias-all/a/x.txt",
		"alias-all/b/link/s.md",
		"alias-all/b/y.txt",
		"alias-all/shared/s.md"
	]);
});
