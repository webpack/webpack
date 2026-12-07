import second from "./second";

const works = /*#__PURE__*/ String(1);
const onLiteral = /*#__PURE__*/ 42;
const onIdentifier = /*#__PURE__*/ works;
const onLiteralWithText = /* #__PURE__ -- @preserve */ 42;

it("should report annotations the parser does not read", () => {
	expect(onLiteral).toBe(42);
	expect(onIdentifier).toBe("1");
	expect(onLiteralWithText).toBe(42);
	expect(second).toBe("second");
});

// #__PURE__ in a line comment is not an annotation
