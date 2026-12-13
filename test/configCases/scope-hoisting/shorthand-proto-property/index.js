import { x as __proto__ } from "./a";
import { fromB } from "./b";
import { fromC } from "./c";

/**
 * @param {object} object object literal under test
 * @param {object} value value expected under its own `__proto__` key
 */
const expectOwnProto = (object, value) => {
	expect(Object.keys(object)).toEqual(["__proto__"]);
	expect(Object.getPrototypeOf(object)).toBe(Object.prototype);
	expect(Object.getOwnPropertyDescriptor(object, "__proto__").value).toBe(
		value
	);
};

it("should keep an imported `{ __proto__ }` shorthand an own property", () => {
	const object = { __proto__ };
	expectOwnProto(object, __proto__);
	expect(object.__proto__.a).toBe(1);
});

it("should keep a renamed `{ __proto__ }` shorthand an own property", () => {
	expect(Object.getOwnPropertyDescriptor(fromB, "__proto__").value.b).toBe(2);
	expectOwnProto(fromB, Object.getOwnPropertyDescriptor(fromB, "__proto__").value);
	expect(Object.getOwnPropertyDescriptor(fromC, "__proto__").value.c).toBe(3);
	expectOwnProto(fromC, Object.getOwnPropertyDescriptor(fromC, "__proto__").value);
});
