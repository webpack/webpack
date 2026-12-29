import { execFileSync } from "child_process";
import path from "path";
import builds from "./builds";

// A real process: the runner's own `require` replaces what the output calls.
const results = JSON.parse(
	execFileSync(process.execPath, [path.join(CASE, "run.js"), __dirname], {
		encoding: "utf8"
	})
);

it("should build every configuration", () => {
	for (const { name, errors, warnings } of __STATS__.children) {
		expect([name, errors, warnings]).toEqual([name, [], []]);
	}
});

for (const { name, log, exports = {}, live = [] } of builds) {
	it(`should run a shared entry module once: ${name}`, () => {
		// A CommonJS library reads a binding once, or live through a getter.
		const steps = name.endsWith("commonjs") || name.endsWith("commonjs-static");
		expect(results[name]).toEqual({
			log,
			exports,
			live:
				live.length === 0
					? []
					: [1, ...live.map((_, i) => i + 2)].map((value) =>
							live.map(() => (steps ? 1 : value))
						)
		});
	});
}
