import { a } from "./a";
import { read } from "./b";
import { c } from "./c";

it("should check only the snapshots that track a changed file", () => {
	expect(a).toBe(Number(WATCH_STEP));
	expect(read).toBe(`export const a = ${WATCH_STEP};\n`);
	expect(c).toBe(0);
});
