import { ok } from "./module";

it("should keep a read before its declaration runs, which throws", () => {
	expect(ok).toBe(true);
});
