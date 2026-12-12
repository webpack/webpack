"use strict";

// One loader per import, as the first fallback sends its whole loader back
module.exports = require("../read-loader")("registry");
