"use strict";

const {
	EMBEDDED_LANGUAGES,
	URIRegEx,
	askEmbeddedRenderer,
	buildDataURI,
	decodeDataURI,
	decodeDataURIPayload,
	encodeDataURIPayload,
	languageOfFilename,
	languageOfMediaType,
	parseDataURI,
	readEmbeddedDataURI
} = require("../../lib/util/dataURL");
const cssMinify = require("../../lib/css/css-minify");
const htmlMinify = require("../../lib/html/html-minify");

describe("dataURL", () => {
	it("should decode base64 payloads", () => {
		const decoded = decodeDataURI("data:text/plain;base64,aGk=");
		expect(decoded).not.toBeNull();
		expect(/** @type {Buffer} */ (decoded).toString()).toBe("hi");
	});

	it("should percent-decode plain-text payloads as utf-8", () => {
		const decoded = decodeDataURI("data:text/plain,hello%20world");
		expect(/** @type {Buffer} */ (decoded).toString()).toBe("hello world");
	});

	it("should preserve Unicode line and paragraph separators in the payload", () => {
		const text = "a\u2028b\u2029c";
		const uri = `data:text/plain,${encodeDataURIPayload(text)}`;
		expect(decodeDataURI(uri)).toEqual(Buffer.from(text));
	});

	it("should keep a malformed percent escape as written", () => {
		const decoded = decodeDataURI("data:text/plain,100%25%20done%");
		expect(/** @type {Buffer} */ (decoded).toString()).toBe("100% done%");
		expect([
			.../** @type {Buffer} */ (decodeDataURI("data:text/plain,%E0%A4%A"))
		]).toEqual([0xe0, 0xa4, 0x25, 0x41]);
	});

	it("should decode an escape that is not UTF-8 to its byte", () => {
		const decoded = decodeDataURI("data:text/plain,caf%E9");
		expect(/** @type {Buffer} */ (decoded).toString("latin1")).toBe("café");
	});

	it("should return null for a non-data URI", () => {
		expect(decodeDataURI("not a data uri")).toBeNull();
	});

	it("should expose a matching regular expression", () => {
		expect(URIRegEx.test("data:,plain")).toBe(true);
		expect(URIRegEx.test("http://example.com")).toBe(false);
	});
});

describe("languageOfMediaType", () => {
	it("should name the languages webpack has a notion of", () => {
		expect(languageOfMediaType("image/svg+xml")).toBe("svg");
		expect(languageOfMediaType("text/css")).toBe("css");
		expect(languageOfMediaType("text/html")).toBe("html");
		expect(languageOfMediaType("application/json")).toBe("json");
		expect(languageOfMediaType("text/javascript")).toBe("javascript");
		expect(languageOfMediaType("application/ecmascript")).toBe("javascript");
		expect(languageOfMediaType("text/x-javascript")).toBe("javascript");
	});

	it("should read the +json structured suffix off the subtype", () => {
		expect(languageOfMediaType("application/manifest+json")).toBe("json");
	});

	it("should ignore case and surrounding space", () => {
		expect(languageOfMediaType("  TEXT/CSS  ")).toBe("css");
	});

	it("should decline what names no language", () => {
		expect(languageOfMediaType("")).toBeUndefined();
		expect(languageOfMediaType("   ")).toBeUndefined();
		expect(languageOfMediaType("image/png")).toBeUndefined();
		expect(languageOfMediaType("application/octet-stream")).toBeUndefined();
	});
});

describe("languageOfFilename", () => {
	it("should read the language off the extension", () => {
		expect(languageOfFilename("/a/icon.svg")).toBe("svg");
		expect(languageOfFilename("/a/style.css")).toBe("css");
		expect(languageOfFilename("/a/page.html")).toBe("html");
		expect(languageOfFilename("/a/data.json")).toBe("json");
	});

	it("should decline an extension naming no language webpack knows", () => {
		expect(languageOfFilename("/a/note.txt")).toBeUndefined();
		expect(languageOfFilename("/a/photo.png")).toBeUndefined();
	});

	it("should decline a name with no extension, and no name at all", () => {
		expect(languageOfFilename("/a/LICENSE")).toBeUndefined();
		expect(languageOfFilename("")).toBeUndefined();
		expect(languageOfFilename(null)).toBeUndefined();
	});
});

describe("parseDataURI", () => {
	it("should split a base64 URI", () => {
		expect(parseDataURI("data:text/css;base64,YQ==")).toEqual({
			mediaType: "text/css",
			parameters: ";base64",
			base64: true,
			payload: "YQ=="
		});
	});

	it("should split a plain URI, newlines in the payload included", () => {
		expect(parseDataURI("data:image/svg+xml,<svg>\n</svg>")).toEqual({
			mediaType: "image/svg+xml",
			parameters: "",
			base64: false,
			payload: "<svg>\n</svg>"
		});
	});

	it("should read the base64 flag as the Fetch standard does", () => {
		for (const uri of [
			"data:text/html; base64,YQ==",
			"data:text/html;base64 ,YQ==",
			"data:text/html;BASE64,YQ==",
			"data:text/html;ba\nse64,YQ=="
		]) {
			expect(parseDataURI(uri)).toHaveProperty("base64", true);
		}
		for (const uri of [
			"data:text/html;base64x,YQ==",
			"data:text/html;x-base64,YQ==",
			"data:text/html;base64;charset=utf-8,YQ==",
			"data:text/html;base64\f,YQ=="
		]) {
			expect(parseDataURI(uri)).toHaveProperty("base64", false);
		}
	});

	it("should return null for what is not a data URI", () => {
		expect(parseDataURI("https://example.com/a.css")).toBeNull();
	});
});

describe("decodeDataURIPayload", () => {
	it("should read a plain payload as written", () => {
		const parsed = /** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
			parseDataURI("data:text/css,a{color:red}")
		);
		expect(decodeDataURIPayload(parsed)).toBe("a{color:red}");
	});

	it("should read a raw # as content", () => {
		const parsed = /** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
			parseDataURI("data:image/svg+xml,<svg fill='#f00'/>")
		);
		expect(decodeDataURIPayload(parsed)).toBe("<svg fill='#f00'/>");
	});

	it("should decode percent-escapes the way the URL parser does", () => {
		/**
		 * @param {string} uri the URI
		 * @returns {string | null} its decoded payload
		 */
		const decode = (uri) =>
			decodeDataURIPayload(
				/** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
					parseDataURI(uri)
				)
			);
		expect(decode("data:text/css,a%7Bcolor%3Ared%7D")).toBe("a{color:red}");
		expect(decode("data:text/css,%C3%A9")).toBe("\u00e9");
		// A `%` starting no escape is itself, as the URL parser reads it.
		expect(decode("data:text/css,a%zz%2")).toBe("a%zz%2");
		expect(decode("data:text/css;charset=utf-8,%41")).toBe("A");
	});

	it("should decline escapes naming bytes that are no UTF-8 text", () => {
		expect(
			decodeDataURIPayload(
				/** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
					parseDataURI("data:text/css,%E9")
				)
			)
		).toBeNull();
		expect(
			decodeDataURIPayload(
				/** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
					parseDataURI("data:text/css;charset=iso-8859-1,%41")
				)
			)
		).toBeNull();
	});

	it("should decline a payload in a charset other than UTF-8", () => {
		/**
		 * @param {string} uri the URI
		 * @returns {string | null} its decoded payload
		 */
		const decode = (uri) =>
			decodeDataURIPayload(
				/** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
					parseDataURI(uri)
				)
			);
		// `a{color:red}`, read as ISO-2022-JP rather than UTF-8
		expect(
			decode("data:text/css;charset=iso-2022-jp;base64,YXtjb2xvcjpyZWR9")
		).toBeNull();
		expect(decode("data:text/css;charset=utf-16,a{color:red}")).toBeNull();
		// Spaces and quotes around the charset are read as Fetch reads them.
		expect(decode("data:text/css; charset=windows-1252,a")).toBeNull();
		expect(decode('data:text/css;charset="iso-8859-1",a')).toBeNull();
		expect(
			decode("data:text/css;charset=iso-8859-1;charset=utf-8,a")
		).toBeNull();
		// A `;` inside a quoted value starts no parameter; a form feed is no space.
		expect(
			decode('data:text/css;x=";charset=utf-8;";charset=windows-1252,a')
		).toBeNull();
		expect(
			decode("data:text/css;\fcharset=utf-8;charset=windows-1252,a")
		).toBeNull();
		// The URL parser escapes a non-ASCII charset, which then still comes first.
		expect(decode('data:text/css;charset="\u2603";charset=utf-8,a')).toBeNull();
		expect(decode('data:text/css; charset="UTF-8" ,a')).toBe("a");
		expect(decode("data:text/css;charset=utf-8;charset=iso-8859-1,a")).toBe(
			"a"
		);
		expect(decode("data:text/css;charset=utf-8;base64,YXtjb2xvcjpyZWR9")).toBe(
			"a{color:red}"
		);
	});

	it("should decode base64 that round-trips", () => {
		const parsed = /** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
			parseDataURI("data:text/css;base64,YXtjb2xvcjpyZWR9")
		);
		expect(decodeDataURIPayload(parsed)).toBe("a{color:red}");
	});

	it("should decline base64 that does not round-trip", () => {
		// re-encoding would write different bytes than the author did
		const parsed = /** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
			parseDataURI("data:text/css;base64,YXtjb2xvcjpyZWR9x")
		);
		expect(decodeDataURIPayload(parsed)).toBeNull();
	});
});

describe("buildDataURI", () => {
	it("should rebuild a plain URI, escaping only what changes its meaning", () => {
		const parsed = /** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
			parseDataURI("data:image/svg+xml,<svg/>")
		);
		expect(buildDataURI(parsed, "<svg a='100%'/>#x")).toBe(
			"data:image/svg+xml,<svg a='100%25'/>%23x"
		);
	});

	it("should keep the parameters the URI was written with", () => {
		const parsed = /** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
			parseDataURI("data:text/css;charset=utf-8;base64,YQ==")
		);
		expect(parsed.parameters).toBe(";charset=utf-8;base64");
		expect(buildDataURI(parsed, "a{}")).toBe(
			"data:text/css;charset=utf-8;base64,YXt9"
		);
		const plain = /** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
			parseDataURI("data:text/css;charset=utf-8,a { }")
		);
		expect(buildDataURI(plain, "a{}")).toBe("data:text/css;charset=utf-8,a{}");
	});

	it("should rebuild a base64 URI in the form it was written", () => {
		const parsed = /** @type {NonNullable<ReturnType<typeof parseDataURI>>} */ (
			parseDataURI("data:text/css;base64,YQ==")
		);
		expect(buildDataURI(parsed, "a{color:red}")).toBe(
			"data:text/css;base64,YXtjb2xvcjpyZWR9"
		);
	});
});

describe("encodeDataURIPayload", () => {
	it("should escape only what the URL parser would read differently", () => {
		expect(encodeDataURIPayload("a b\"<>'{}")).toBe("a b\"<>'{}");
		expect(encodeDataURIPayload("100%#x")).toBe("100%25%23x");
		expect(encodeDataURIPayload("a\tb\nc\rd\u0000\u007f")).toBe(
			"a%09b%0Ac%0Dd%00%7F"
		);
		// Trailing spaces are stripped off a URL, leading ones inside it are not.
		expect(encodeDataURIPayload("  a  ")).toBe("  a%20%20");
	});

	it("should round-trip through the decoder a data: module reads with", () => {
		const text = "var a = '100%';\n// #x \t";
		expect(
			decodeDataURI(`data:text/javascript,${encodeDataURIPayload(text)}`)
		).toEqual(Buffer.from(text, "utf8"));
	});
});

describe("readEmbeddedDataURI", () => {
	it("should read the payload and the language its media type names", () => {
		expect(readEmbeddedDataURI('data:application/json,{"a":1}')).toEqual({
			parsed: {
				mediaType: "application/json",
				parameters: "",
				base64: false,
				payload: '{"a":1}'
			},
			type: "json",
			payload: '{"a":1}'
		});
	});

	it("should decline what offers nothing to render", () => {
		expect(readEmbeddedDataURI("https://example.com/a.json")).toBeNull();
		expect(readEmbeddedDataURI("data:image/png;base64,AAAA")).toBeNull();
		expect(readEmbeddedDataURI("data:application/json,")).toBeNull();
	});

	it("should keep a fragment apart from the payload", () => {
		for (const [uri, rebuilt] of [
			[
				"data:image/svg+xml;base64,PHN2Zy8+#a",
				"data:image/svg+xml;base64,PHN2ZyBpZD0iYSIvPg==#a"
			],
			["data:image/svg+xml,%3Csvg/%3E#a", 'data:image/svg+xml,<svg id="a"/>#a'],
			[
				"data:image/svg+xml,<svg/>#svgView(viewBox(0,0,1,1))",
				'data:image/svg+xml,<svg id="a"/>#svgView(viewBox(0,0,1,1))'
			]
		]) {
			const read =
				/** @type {NonNullable<ReturnType<typeof readEmbeddedDataURI>>} */ (
					readEmbeddedDataURI(uri)
				);
			expect(read.payload).toBe("<svg/>");
			expect(buildDataURI(read.parsed, '<svg id="a"/>')).toBe(rebuilt);
		}
	});

	it("should decline a raw # inside the payload", () => {
		expect(
			readEmbeddedDataURI("data:image/svg+xml,%3Csvg%20fill=%22#f00%22/%3E")
		).toBeNull();
		expect(
			readEmbeddedDataURI('data:application/json,{ "b" : "#" }')
		).toBeNull();
		// An escaped one is content, so the payload is offered.
		expect(
			readEmbeddedDataURI('data:application/json,{ "b" : "%23" }')
		).toMatchObject({ payload: '{ "b" : "#" }' });
	});
});

describe("EMBEDDED_LANGUAGES", () => {
	it("should be what each minifier says it can offer", () => {
		/**
		 * @param {string[]} languages languages a consumer says it handles
		 * @returns {string[]} the same languages, in a comparable order
		 */
		const sorted = (languages) => [...languages].sort();
		const shared = sorted(EMBEDDED_LANGUAGES);
		expect(sorted(cssMinify.getEmbeddedTypes())).toEqual(shared);
		expect(sorted(htmlMinify.getEmbeddedTypes())).toEqual(shared);
	});
});

describe("askEmbeddedRenderer", () => {
	it("should tell the renderer the fragment only when there is one", async () => {
		/** @type {import("../../lib/util/dataURL").EmbeddedPrintInfo[]} */
		const seen = [];
		/**
		 * @param {string} source the offered body
		 * @param {import("../../lib/util/dataURL").EmbeddedPrintInfo} info what the host says about it
		 * @returns {string} the body unchanged
		 */
		const render = (source, info) => {
			seen.push(info);
			return source;
		};
		await askEmbeddedRenderer(
			render,
			{ source: "x", type: "svg", hostType: "css", fragment: "#a" },
			[]
		);
		await askEmbeddedRenderer(
			render,
			{ source: "x", type: "svg", hostType: "css" },
			[]
		);
		expect(seen).toEqual([
			{ type: "svg", hostType: "css", fragment: "#a" },
			{ type: "svg", hostType: "css" }
		]);
		expect("fragment" in seen[1]).toBe(false);
	});
});
