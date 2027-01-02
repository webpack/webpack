"use strict";

const { Kept } = require("./kept.mjs");
const { make } = require("./typed/made");

const kept = [];

module.exports = () => {
	kept.push(new Kept(1), make());
};
