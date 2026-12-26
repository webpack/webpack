import { b as impure } from "./impure/b";
import { b as pure } from "./pure/b";
import { log } from "./log";

it("should run a side effect reached through another module of the cycle", () => {
	expect(log).toEqual(["effect"]);
});

it("should drop an unused cycle without side effects", () => {
	const main = __STATS__.chunks.find(({ names }) => names.includes("main"));
	const names = __STATS__.modules
		.filter(({ chunks }) => chunks.includes(main.id))
		.map(({ name }) => name);

	expect(names).toContain("./impure/b.js");
	expect(names).not.toContain("./pure/a.js");
	expect(names).not.toContain("./pure/b.js");
});
