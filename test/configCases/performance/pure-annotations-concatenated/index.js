import inner from "./inner.js";

const onLiteral = /*#__PURE__*/ 42;

it("should look through concatenation for the annotations", () => {
	expect(onLiteral).toBe(42);
	expect(inner).toBe("inner");
});
