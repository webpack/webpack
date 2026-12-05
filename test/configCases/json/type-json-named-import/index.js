import { a } from "./data.json" with { type: "json" };
export { a as b } from "./data.json" with { type: "json" };

it("should not build named imports of a JSON module", () => {
	expect(a).toBeUndefined();
});
