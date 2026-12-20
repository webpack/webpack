import { parse, stringify, v4, v5, validate, version } from "uuid";

it("uuid sets version and variant bits in supplied entropy", () => {
	const random = Uint8Array.from({ length: 16 }, (_, index) => index);
	const identifier = v4({ random });
	expect(identifier).toBe("00010203-0405-4607-8809-0a0b0c0d0e0f");
	expect(version(identifier)).toBe(4);
	expect(validate(identifier)).toBe(true);
	expect(stringify(parse(identifier))).toBe(identifier);
	expect(validate("not-a-uuid")).toBe(false);
	expect(() => parse("invalid")).toThrow(TypeError);
});

it("uuid hashes DNS names reproducibly", () => {
	const identifier = v5("www.example.com", v5.DNS);
	expect(identifier).toBe("2ed6657d-e927-568b-95e1-2665a8aea6a2");
	expect(version(identifier)).toBe(5);
	expect(v5("www.example.com", v5.DNS)).toBe(identifier);
	expect(v5("www.example.org", v5.DNS)).not.toBe(identifier);
});
