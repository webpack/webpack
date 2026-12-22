"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");

const marker = path.join(os.tmpdir(), `webpack-worker-pool-flaky-${process.pid}`);

fs.appendFileSync(`${marker}.log`, "load\n");
if (fs.existsSync(marker)) {
	throw new Error("broken module");
}

module.exports.hello = () => "ok";
