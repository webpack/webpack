"use strict";

const { fixture } = require("../../helpers/fixture");
const jsonMinify = require("../../../lib/json/json-minify");

/** @import { JsonValue } from "../../../lib/fs/fs" */

const SOURCE = fixture(
	"json",
	"json-minify-should-drop-whitespace-between-tokens-and-keep-every-token-as-written"
);

describe("jsonMinify", () => {
	it("should drop whitespace between tokens and keep every token as written", async () => {
		const { code } = await jsonMinify({ "data.json": SOURCE });
		expect(code).toMatchSnapshot();
		/** @type {JsonValue} */
		const parsed = JSON.parse(code);
		expect(parsed).toEqual(JSON.parse(SOURCE));
	});

	it("should read a Buffer as UTF-8", async () => {
		const { code } = await jsonMinify({
			"data.json": Buffer.from(
				fixture("json", "json-minify-should-read-a-buffer-as-utf-8")
			)
		});
		expect(code).toMatchSnapshot();
	});

	it("should return source that is not JSON unchanged", async () => {
		const source = fixture(
			"json",
			"json-minify-should-return-source-that-is-not-json-unchanged"
		);
		const { code } = await jsonMinify({ "data.json": source });
		expect(code).toBe(source);
	});
});
