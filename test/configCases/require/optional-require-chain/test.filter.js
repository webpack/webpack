"use strict";

const supportsNullishCoalescing = require("../../../helpers/supportsNullishCoalescing");
const supportsOptionalChaining = require("../../../helpers/supportsOptionalChaining");

module.exports = () =>
	supportsOptionalChaining() && supportsNullishCoalescing();
