"use strict";

const fs = require("fs");
const path = require("path");

const state = fs
	.readFileSync(path.join(__dirname, "state.txt"), "utf8")
	.trim();

if (state === "broken") {
	throw new Error("broken at require time");
}

module.exports.hello = () => "ok";
