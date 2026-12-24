"use strict";

const fs = require("fs");
const path = require("path");
const { xmlMinify } = require("../..").html;
const { encodeUtf16 } = require("../fixtures/xml/scour-encoding-utf8/fixture");
const { fixture } = require("../helpers/fixture");

describe("htmlMinify — a page in another encoding", () => {
	const htmlMinify = require("../../lib/html/html-minify");
	const util = require("util");

	// Shift_JIS only where the runtime decodes it
	const decodesShiftJis = (() => {
		try {
			return new util.TextDecoder("shift_jis").encoding === "shift_jis";
		} catch (_err) {
			return false;
		}
	})();
	const itShiftJis = decodesShiftJis ? it : it.skip;

	/**
	 * @param {string} name the fixture's name past the shared prefix
	 * @returns {string} its source
	 */
	const encoded = (name) =>
		fixture(
			"html",
			`html-minify-writes-a-page-in-another-encoding-back-in-it${name}`
		);

	/**
	 * @param {string} text characters
	 * @returns {string} their Shift_JIS bytes, one character per byte
	 */
	const sjis = (text) =>
		Buffer.from(
			text.replace(/[^\0-\u007F]/g, (char) =>
				Buffer.from(
					/** @type {Record<string, number[]>} */ ({
						日: [0x93, 0xfa],
						本: [0x96, 0x7b],
						ぜ: [0x82, 0xba],
						ひ: [0x82, 0xd0]
					})[char]
				).toString("latin1")
			),
			"latin1"
		).toString("latin1");

	itShiftJis(
		"minifies its characters and writes them back in its encoding",
		async () => {
			const result = await htmlMinify({ "page.html": encoded("") });
			expect(result.warnings).toBeUndefined();
			// a character Shift_JIS lacks is written as a reference
			expect(result.code).toBe(
				sjis("<meta charset=shift_jis><p title=日本>ぜひ & &#xa9; A")
			);
		}
	);

	itShiftJis(
		"checks each built-in JavaScript answer against the page encoding",
		async () => {
			const result = await htmlMinify(
				{ "page.html": encoded("-2") },
				undefined,
				{
					javascript: { compress: false, mangle: false }
				}
			);
			expect(result.errors).toBeUndefined();
			expect(result.code).toBe(
				sjis(
					'<meta charset=shift_jis><script>var a = "\\u00e9", b = "日本"</script><script>var c="ぜひ";</script>'
				)
			);
		}
	);

	itShiftJis(
		"keeps a script body as written where its answer needs a character the encoding lacks",
		async () => {
			const result = await htmlMinify(
				{ "page.html": encoded("-2") },
				undefined,
				{
					renderEmbeddedSource: (source) =>
						source.replace("\\u00e9", "\u00E9").replace(/ = /g, "=")
				}
			);
			expect(result.code).toBe(
				sjis(
					'<meta charset=shift_jis><script>var a = "\\u00e9", b = "日本"</script><script>var c="ぜひ"</script>'
				)
			);
		}
	);
});

describe("xmlMinify — bytes in another encoding", () => {
	it("keeps a document in another encoding byte for byte", async () => {
		const bytes = fs.readFileSync(
			path.join(
				__dirname,
				"../fixtures/xml/scour-encoding-iso-8859-15/source.bin"
			)
		);
		const result = await xmlMinify({ "a.svg": bytes });
		expect(result.code).toEqual(bytes);
		expect(result.warnings).toHaveLength(1);
	});

	it.each([
		{
			name: "little endian with a mark",
			littleEndian: true,
			byteOrderMark: true
		},
		{
			name: "big endian with a mark",
			littleEndian: false,
			byteOrderMark: true
		},
		{
			name: "little endian without a mark",
			littleEndian: true,
			byteOrderMark: false
		},
		{
			name: "big endian without a mark",
			littleEndian: false,
			byteOrderMark: false
		}
	])("keeps UTF-16 bytes in $name", async ({ littleEndian, byteOrderMark }) => {
		const bytes = encodeUtf16(
			fixture("xml", "scour-encoding-utf8"),
			littleEndian,
			byteOrderMark
		);
		const result = await xmlMinify({ "a.svg": bytes });
		expect(result.code).toEqual(bytes);
		expect(result.warnings).toHaveLength(1);
	});

	it("keeps undecodable bytes without an XML declaration", async () => {
		const bytes = fs.readFileSync(
			path.join(
				__dirname,
				"../fixtures/xml/scour-encoding-iso-8859-15/source.bin"
			)
		);
		const source = bytes.subarray(bytes.indexOf(10) + 1);
		const result = await xmlMinify({ "a.svg": source });
		expect(result.code).toEqual(source);
		expect(result.warnings).toHaveLength(1);
	});
});
