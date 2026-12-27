export { ErasedType } from "./types";
export const value = 1;

it("should load with a re-exported name its module does not export", async () => {
	// also imported on demand, `./types` stays out of the entry's concatenation
	const types = await import("./types");

	expect(types.present).toBe(2);
	expect(value).toBe(1);
});
