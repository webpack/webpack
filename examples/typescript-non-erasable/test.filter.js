"use strict";

const supportsForkTsChecker = require("../../test/helpers/supportsForkTsChecker");
const supportsTsLoader = require("../../test/helpers/supportsTsLoader");

module.exports = () => supportsTsLoader() && supportsForkTsChecker();
