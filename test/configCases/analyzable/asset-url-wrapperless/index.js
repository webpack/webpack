import fs from "fs";
import path from "path";

const load = () => ({
	flat: import(/* webpackChunkName: "flat" */ "./flat"),
	deep: import(/* webpackChunkName: "nested/deep" */ "./deep")
});

// A pattern rather than a needle: the minimizer renames the module parameters and
// would fold a needle into a literal that matches itself.
const wrapper = /[\w$]\.exports\s*=\s*[\w$]+\.p\s*\+/;

it("should resolve the asset whichever form the reference takes", async () => {
	const { flat, deep } = load();
	expect(fs.readFileSync((await flat).url, "utf8")).toContain(
		"the asset content"
	);
	expect(fs.readFileSync((await deep).url, "utf8")).toContain(
		"the asset content"
	);
});

it("should emit no wrapper for an asset every consumer names itself", () => {
	const dir = __STATS__.outputPath;
	const read = (prefix) =>
		fs.readFileSync(
			path.join(
				dir,
				fs
					.readdirSync(dir)
					.find((f) => f.startsWith(prefix) && f.endsWith(".mjs"))
			),
			"utf8"
		);

	// Both depths, since only their own chunk can carry a wrapper for them.
	const deep = fs.readFileSync(
		path.join(
			dir,
			"nested",
			fs.readdirSync(path.join(dir, "nested")).find((f) => f.endsWith(".mjs"))
		),
		"utf8"
	);

	for (const source of [read("bundle0"), read("flat."), deep]) {
		expect(source).not.toMatch(wrapper);
	}
	// Each depth bakes its own literal, so nothing reads the public path either.
	expect(read("flat.")).toMatch(/["'`]\.\/asset\.txt["'`],\s*import\.meta\.url/);
	expect(deep).toMatch(/["'`]\.\.\/asset\.txt["'`],\s*import\.meta\.url/);
});
