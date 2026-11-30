import { read, value } from "./state";

function writeDestructured() {
	({ value } = { value: 2 });
}

it("should reject a destructuring write to an imported binding", () => {
	expect(writeDestructured).toThrow();
	expect(read()).toBe(1);
	expect(value).toBe(1);
});

function readAfterWrite(write) {
	write && ({ value = 3 } = {});
	return value;
}

it("should throw a TypeError and leave a global of the same name alone", () => {
	globalThis.value = "GLOBAL";
	try {
		expect(writeDestructured).toThrow(TypeError);
		expect(globalThis.value).toBe("GLOBAL");
	} finally {
		delete globalThis.value;
	}
});

it("should keep reading the import after a destructuring write", () => {
	expect(readAfterWrite(false)).toBe(1);
	expect(() => readAfterWrite(true)).toThrow(TypeError);
});

it("should keep the writing module out of concatenation", () => {
	expect(__STATS__.modules.filter((m) => m.modules)).toHaveLength(0);
});
