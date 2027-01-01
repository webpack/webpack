"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const files = fs.readdirSync(options.output.path);
		const read = (file) =>
			fs.readFileSync(path.join(options.output.path, file), "utf8");
		const code = read("bundle0.js");
		expect(code).toContain("expect([`b`,");
		expect(code).toMatch(/`x!`,"\$\{ beep \}"\]/);
		expect(code).toContain("var[first,second=2]=source");
		expect(code).toContain("{known,renamed:other,given=4}=empty");
		expect(code).toContain("[kept=/*! keep */void 0]");
		expect(code).toContain("function(parameter=void 0)");
		expect(code).toContain("method(parameter=void 0)");
		// `-1` and `1.5` name no index and no built-in, reading `undefined` too.
		expect(code).toContain(
			"expect([`undefined`,3,void 0,void 0,void 0,void 0,void track(`hole`)"
		);
		expect(code).not.toContain("void(track(`hole`))");
		expect(code).toContain(
			"var pattern=/a/,runs=(track(`made`),`runs`);return[`array`,typeof pattern,`function`,`object`,runs,1]"
		);
		expect(code).toContain("return[!0,!0,!0,(object.p,!0),(flag&&object.p,!0)");
		expect(code).toContain("expect([`undefined`,void 0,void 0,void 0,void 0])");
		expect(code).not.toContain("unread");
		expect(code).toContain(
			"if(flag.push(`kept`),flag.push(`on`),flag.length)flag.push(`else`);if(0){"
		);
		expect(code).toContain(
			"return[`undefined`,`undefined`,`undefined`,`undefined`]"
		);
		expect(code).toContain("var commented}");
		expect(code).toContain("try{for(;;)step()}");
		expect(code).toContain("try{for(;;)step(),step()}");
		expect(code).toContain("if(count){for(;;)if(step())step()}else step()");
		expect(code).toContain("for(;count++,!(count>0););");
		expect(code).toContain(
			"function neverCalled(){for(;;);do{track(`loop`)}while(/*! kept */1)}"
		);
		expect(code).toContain(
			"if(log.push(`before`),log.push(`one`),done||log.push(`two`),done)log.push(`bare`),log.length&&log.push(`again`);if(log.push(`try`),done)"
		);
		const chunk = files.find(
			(file) => file !== "bundle0.js" && file.endsWith(".js")
		);
		expect(read(/** @type {string} */ (chunk))).toContain(
			'function pick(log){return log.push("kept"),log}'
		);
	}
};
