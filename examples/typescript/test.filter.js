"use strict";

const supportsForkTsChecker = require("../../test/helpers/supportsForkTsChecker");

module.exports = () =>
	"stripTypeScriptTypes" in require("module") && supportsForkTsChecker();
