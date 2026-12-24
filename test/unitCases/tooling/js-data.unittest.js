"use strict";

const {
	printer: { createUnicode }
} = require("../../../lib/javascript/syntax");

describe("JavaScript syntax data", () => {
	it("should read characters as terser's unicode helpers do", async () => {
		const terserUnicode = await import(
			require
				.resolve("terser")
				.replace(/dist[\\/]bundle\.min\.js$/, "lib/unicode.js")
		);
		const ours = createUnicode();
		/** @type {string[]} */
		const disagreements = [];
		for (let code = 0; code <= 0x10ffff; code++) {
			const character = String.fromCodePoint(code);
			for (const [mine, theirs] of [
				[ours.isIdentifierStart, terserUnicode.is_identifier_start],
				[ours.isIdentifierChar, terserUnicode.is_identifier_char],
				[ours.isIdentifierStartBroad, terserUnicode.is_identifier_start_broad],
				[ours.isIdentifierCharBroad, terserUnicode.is_identifier_char_broad]
			]) {
				if (mine(character) !== theirs(character)) {
					disagreements.push(`${theirs.name} U+${code.toString(16)}`);
				}
			}
		}
		expect(disagreements).toEqual([]);
		for (const text of ["a\u{1F600}b", "\uD83D", "\uDE00x", "x\uD83D\uDE00"]) {
			for (let i = 0; i < text.length; i++) {
				expect([
					ours.getFullChar(text, i),
					ours.getFullCharCode(text, i)
				]).toEqual([
					terserUnicode.get_full_char(text, i),
					terserUnicode.get_full_char_code(text, i)
				]);
			}
		}
		for (const name of ["a", "$_9", "9a", "a-b", "é", ""]) {
			expect(ours.isBasicIdentifier(name)).toBe(
				terserUnicode.is_basic_identifier_string(name)
			);
		}
	});

	// What the printer asks of a name: any engine's, or Unicode 8's alone.
	it("should read a name as any engine's, or Unicode 8's alone", () => {
		const { isIdentifierCharacter, isIdentifierString } = createUnicode();
		const characters = ["a", "$", "\u200c", "é", "-", "\u{1E900}", "😀"];
		expect(
			characters.filter((character) => !isIdentifierCharacter(character))
		).toEqual(["-", "😀"]);
		for (const [
			name,
			allowSurrogates,
			expected
		] of /** @type {[string, boolean, boolean][]} */ ([
			["a", false, true],
			["", false, false],
			["9a", false, false],
			["a\uD800", false, false],
			["a\uD800", true, false],
			["\u{1E900}x", true, false],
			["é\u{1D7CE}", true, true],
			["\u{10000}\u{1E900}", true, false],
			["a-b", true, false]
		])) {
			expect([name, isIdentifierString(name, allowSurrogates)]).toEqual([
				name,
				expected
			]);
		}
	});
});
