import { calls } from "./dep";
import { expected } from "./redeclarations";

it("keeps every impure initializer of a var redeclared thousands of times", () => {
	expect(calls.count).toBe(expected);
});
