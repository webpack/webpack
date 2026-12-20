import { value, valueLocal } from "./value";
import {
	viaShorthand,
	viaArrow,
	viaBody,
	afterComment,
	shorthandLocal
} from "./shorthand";
import { read } from "./destructure";
import AnonymousClass from "./default-class";
import answer from "./default-expression";
import { nested } from "./nested-require";
import { escaped } from "./escaped";
import { localMax } from "./shadow";
import {
	definedMax,
	definedString,
	definedNumber,
	definedType,
	definedComment,
	definedLineComment,
	definedSpread,
} from "./defined";
import { value as definedDivision } from "./defined-division";
import { value as definedObject } from "./defined-object";
import { value as definedFunction } from "./defined-function";
import { value as definedArrow } from "./defined-arrow";
import { value as definedArrowParameter } from "./defined-arrow-parameter";
import { value as definedNameBeforeColon } from "./defined-name-before-colon";
import { value as definedEscape } from "./defined-escape";

const commonjs = require("./commonjs");

const local = "index";

it("should keep every module's own top-level names apart", () => {
	expect(local).toBe("index");
	expect(valueLocal).toBe("value");
	expect(shorthandLocal).toBe("shorthand");
});

it("should read an import where code generation replaced it", () => {
	expect(viaShorthand).toEqual({ value: 1 });
	expect(viaArrow()).toBe(1);
	expect(viaBody()).toBe(2);
	expect(afterComment).toEqual([value]);
	expect(read()).toBe(1);
});

it("should keep the names a default export and a rename declare", () => {
	expect(new AnonymousClass().name()).toBe("anonymous class");
	expect(answer).toBe(42);
	expect(nested).toBe(42);
	expect(escaped).toBe("escaped");
});

it("should not let a module's own Math capture the global one", () => {
	expect(localMax).toBe("local");
	expect(definedMax).toBe(2);
	expect(definedType).toBe("object");
});

it("should read the values a define inserts", () => {
	expect(definedString).toBe('it\'s "quoted"');
	expect(definedNumber).toBe(1500);
	expect(definedComment).toBe(1);
	expect(definedLineComment).toBe(1);
	expect(definedSpread).toEqual([1, 2]);
	expect(definedDivision).toBe(2);
	expect(definedObject).toEqual({ a: 1 });
	expect(definedFunction()).toBe(1);
	expect(definedArrow()).toBe(1);
	expect(definedArrowParameter(3)).toBe(3);
	expect(definedNameBeforeColon).toBe(Math);
	expect(definedEscape).toBe("A");
});

it("should keep a wrapped CommonJS body's free names global", () => {
	expect(commonjs.max).toBe(2);
});
