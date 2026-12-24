import { a } from "./a";
import { read } from "./b";
import { c } from "./c";

it("should check every snapshot when the watcher ignores paths", () => {
	expect(a).toBe(Number(WATCH_STEP));
	expect(read).toBe(`export const a = ${WATCH_STEP};\n`);
	expect(c).toBe(0);
});
