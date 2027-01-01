"use strict";

// What is required only to run, or only by what never runs.

const { nameOf } = require("./files/names");
const { measured } = require("./files/measured");
const { total } = require("./files/sizes");

exports.measured = () => measured("a bc");
exports.named = () => nameOf("a");
exports.total = () => total();
