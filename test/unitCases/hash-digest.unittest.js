"use strict";

const createHash = require("../../lib/util/createHash");
const {
	canEncode,
	decode,
	digest,
	encode
} = require("../../lib/util/hash/hash-digest");

/** @type {import("../../lib/util/hash/hash-digest").Base[]} */
const BASES = ["26", "32", "36", "49", "52", "58", "62"];

describe("hash-digest base-N", () => {
	const samples = [
		"",
		"00",
		"000000",
		"01",
		"abcdef",
		"0000abcdef",
		"00000001",
		"0000ffff",
		"ffffffffffffffff",
		"fec455e8e47a6923",
		"00000000000000000001"
	];

	for (const base of BASES) {
		for (const hex of samples) {
			it(`round-trips ${hex || "(empty)"} in base${base}`, () => {
				const buf = Buffer.from(hex, "hex");
				expect(decode(encode(buf, base), base).toString("hex")).toBe(hex);
			});
		}
	}

	it("preserves leading zero bytes (no collapse / collision)", () => {
		// each leading 0x00 byte becomes one leading alphabet[0] char
		expect(encode(Buffer.from("0000abcdef", "hex"), "58")).toBe("11zi2A");
		expect(encode(Buffer.from("abcdef", "hex"), "58")).toBe("zi2A");
		// all-zero input keeps its byte length
		expect(encode(Buffer.from("000000", "hex"), "62")).toBe("000");
	});

	it("keeps a sliced length meaningful for zero-heavy digests", () => {
		const enc = encode(Buffer.from("00000000000000000001", "hex"), "62");
		expect(enc).toBe("0000000001");
		expect(enc.slice(0, 8)).toHaveLength(8);
	});
});

describe("hash-digest canEncode", () => {
	it("accepts the base-N digests and base64url", () => {
		for (const base of BASES) {
			expect(canEncode(`base${base}`)).toBe(true);
		}
		expect(canEncode("base64url")).toBe(true);
	});

	it("accepts the encodings Node supports", () => {
		for (const encoding of [
			"hex",
			"base64",
			"binary",
			"latin1",
			"utf16le",
			"BASE64"
		]) {
			expect(canEncode(encoding)).toBe(true);
		}
	});

	it("rejects everything else", () => {
		for (const encoding of [
			"base99",
			"base16",
			"base64safe",
			"base",
			"62",
			"base__proto__"
		]) {
			expect(canEncode(encoding)).toBe(false);
		}
	});
});

describe("hash-digest digest", () => {
	it('encodes "binary" as latin1 for every built-in hash', () => {
		for (const algorithm of ["md4", "xxhash64", "sha256"]) {
			const latin1 = createHash(algorithm);
			latin1.update("abc");
			const binary = createHash(algorithm);
			binary.update("abc");

			expect(digest(binary, "binary")).toBe(digest(latin1, "latin1"));
		}
	});
});
