"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

module.exports = {
	afterExecute(options) {
		const dir = options[0].output.path;
		for (const file of fs.readdirSync(dir)) {
			if (!/\.m?js$/.test(file)) continue;
			const source = fs.readFileSync(path.join(dir, file), "utf8");
			// ES5 reads a raw line separator as a line break, even in a string;
			// in a block comment it is fine
			const code = source.replace(/\/\*[\s\S]*?\*\//g, "");
			expect(/[\u2028\u2029]/.test(code)).toBe(false);
			// The exports the HMR code compares across updates are the module's own.
			const exports = [];
			// The variable is the string read right before `hot.data`; the minifier
			// renames it and may switch its quotes.
			const regExp =
				/[=]\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\$]|\\.)*`);(?:\s*\/\/[^\n]*)?\s*(?:if\s*\()?[\w$.]*hot\.data(?:\?\.|\s*&&\s*[\w$.]+\.)__webpack_css_exports__/g;
			let match;
			while ((match = regExp.exec(source)) !== null) {
				exports.push(JSON.parse(vm.runInNewContext(match[1])));
			}
			expect(exports).toContainEqual({
				"a\u2028b": "style_module_css-a\u2028b",
				"c@@webpackFullHash@@": "style_module_css-c@@webpackFullHash@@"
			});
		}
	}
};
