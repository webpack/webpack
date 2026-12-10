import order from "./order";
import "./first";
import "./pure-bare";
import pureUsed, { value } from "./pure-used";
import { value as impureValue } from "./impure";
import { fromConsumer } from "./pure-esm-consumer";
import "./last";

// a local function, so a minimizer can't fold the needle into one literal
const join = (separator, ...parts) => parts.join(separator);

require("./pure-required");

it("should evaluate impure neighbours in order around dropped pure modules", () => {
	expect(order).toEqual(["first", "impure", "last"]);
});

it("should leave dropped pure modules out of the bundle", () => {
	const source = require("fs").readFileSync(__filename, "utf8");
	expect(source).not.toContain(join(" ", "pure-bare body", "marker"));
	expect(source).not.toContain(join(" ", "pure-required body", "marker"));
});

it("should read a pure module kept for its exports", () => {
	expect(value).toBe(1);
	expect(pureUsed.value).toBe(1);
	// `module.exports` replaced the object `exports` still points at
	expect(pureUsed.read().original).toBe(true);
	expect(impureValue).toBe(2);
	expect(fromConsumer).toBe(3);
});
