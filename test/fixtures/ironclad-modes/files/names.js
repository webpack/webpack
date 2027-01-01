"use strict";

const once = require("./once");

const nameOf = (text) => ({ text }).text;

// Nothing calls it, so nothing takes `once` either.
const later = (fn) => once(fn);

module.exports = { later, nameOf };
