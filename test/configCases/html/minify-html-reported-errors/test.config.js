"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const [{ offers }] = options.optimization.minimizer;
		/**
		 * @param {string} name an emitted page
		 * @returns {string} its content
		 */
		const read = (name) =>
			fs.readFileSync(path.join(options.output.path, name), "utf8");

		// A thrown renderer leaves the handler as written.
		expect(read("handler.throws.html")).toBe('<p onclick="var = broken(">x');
		// A handler is offered as the function body it is, even one that does
		// not parse.
		expect(offers["handler.offers.html"]).toEqual([
			'javascript/event-handler:"var = broken("'
		]);
		// The CSS minifier failing on both bodies leaves them as written, and
		// the JSON beside them is still minified.
		expect(read("embedded-code.html")).toBe(
			'<style>a { b : c }</style><p style="b : c">x</p><script type=application/json>{"a":1}</script>'
		);
	}
};
