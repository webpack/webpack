import validators from "./validators.cjs"

it("should not insert a semicolon after a comma when the right side is a function", () => {
	const first = 1
	validators.a = function () { return first; },
	validators.b = function () { return 2 }

	expect([validators.a(), validators.b()]).toEqual([1, 2])
})

it("should not insert a semicolon after a comma when the right side is an IIFE", () => {
	validators.c = 1,
	validators.d = (function () { return 3 })()

	expect(validators.d).toBe(3)
})

it("should not insert a semicolon after a comma when the right side has a static block", () => {
	validators.e = 1,
	validators.f = class {
		static { this.value = 4 }
	}

	expect(validators.f.value).toBe(4)
})

it("should keep the semicolon after a newline when the right side is a function", () => {
	const value = 5
	;(validators.g = function () { return value })
	validators.h = function () { return 6 }

	expect([validators.g(), validators.h()]).toEqual([5, 6])
})
