"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const code = fs.readFileSync(
			path.join(options.output.path, "bundle0.js"),
			"utf8"
		);
		expect(code).not.toContain("block:");
		expect(code).toContain("{let o=1;do{}while(o-- >0)}try{return o}");
		expect(code).toContain("{let t=3;for(;t-- >0;);}return t");
		expect(code).toContain("{let c=log.length+1;log.push(c)}log.push(1)");
	}
};
