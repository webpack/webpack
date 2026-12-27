import * as lib from "lib";
import { Dynamic } from "dynamic";

it("should keep the namespace objects' behavior", () => {
	expect(lib.a1()).toBe("a1");
	const { Foo, Proto } = lib;
	expect(Foo.count).toBe(0);
	Foo.increment();
	expect(Foo.count).toBe(1);
	expect(Object.keys(Foo)).toEqual(["count", "increment", "unused"]);
	expect(Object.prototype.toString.call(Foo)).toBe("[object Module]");
	expect(Foo.__esModule).toBe(true);
	expect(Object.getOwnPropertyDescriptor(Foo, "count")).toEqual(
		expect.objectContaining({ enumerable: true, configurable: false })
	);
	expect(() => {
		"use strict";
		Foo.count = 5;
	}).toThrow(TypeError);
	expect(Object.prototype.hasOwnProperty.call(Proto, "__proto__")).toBe(true);
	expect(Proto.__proto__).toBe("proto-value");
	expect(Object.getPrototypeOf(Proto)).toBe(Object.prototype);
	expect(lib.direct).toBe("enum-a");
	expect(lib.getEnums().ENUM_B).toBe("enum-b");
	expect(Object.keys(lib.getEnums())).toEqual(["ENUM_A", "ENUM_B"]);
});

it("should copy runtime re-exports into a pure namespace object", () => {
	expect(Dynamic.own).toBe("own");
	expect(Dynamic.fromLegacy).toBe("from-legacy");
	expect(Object.keys(Dynamic).sort()).toEqual(["fromLegacy", "own"]);
});
