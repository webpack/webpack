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
import {
	matches as definedRegExp,
	kind as definedTypeofRegExp,
	ratio as definedNameDivision,
	raw as definedTemplate
} from "./defined-regexp";
import { value as definedObject } from "./defined-object";
import { value as definedFunction } from "./defined-function";
import { value as definedArrow } from "./defined-arrow";
import { value as definedArrowParameter } from "./defined-arrow-parameter";
import { value as definedNameBeforeColon } from "./defined-name-before-colon";
import { value as definedEscape } from "./defined-escape";
import { inObject, withComment } from "./defined-arrow-follow";
import { kept } from "./unused-specifier";
import {
	arrowParameters,
	arrowBlock,
	arrowNameBlock,
	functionParameter,
	methods,
	AnonymousClass as DefinedClass,
	array
} from "./defined-functions";
import { labelBody, declaringBody, slashAfterBrace } from "./defined-refused";

const commonjs = require("./commonjs");
const commonjsUnused = require("./commonjs-unused");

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
	expect(definedRegExp).toBe(true);
	expect(definedTypeofRegExp).toBe("object");
	expect(definedNameDivision).toBe(1);
	expect(definedTemplate).toBe("a\\b");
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

it("should read the names an unused export or import declares", () => {
	expect(commonjsUnused.used).toBe(1);
	expect(kept).toBe("kept");
});

it("should read an inserted arrow before a brace or a comment", () => {
	expect(inObject.f()).toBe(1);
	expect(withComment()).toBe(1);
});

it("should read the functions, methods and classes a define inserts", () => {
	expect(arrowParameters(1, 2)).toBe(3);
	expect(arrowBlock(2)).toBe(4);
	expect(arrowNameBlock(2)).toBe(6);
	expect(functionParameter(5)).toBe(5);
	expect(methods.f(7)).toBe(7);
	expect(methods.g).toBe(2);
	expect(typeof DefinedClass).toBe("function");
	expect(array).toEqual([1, Math.max, 2]);
	expect(labelBody()).toBe(1);
	expect(declaringBody()).toBe(1);
	expect(slashAfterBrace).toBeNaN();
});
