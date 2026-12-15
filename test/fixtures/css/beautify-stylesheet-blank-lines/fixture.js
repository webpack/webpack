"use strict";

/**
 * @returns {string} adjacent rules with physical line endings and differently sized blank gaps
 */
const source = () =>
	"\n\n.a{x:1}.b{x:2}\n.c{x:3}\n\n.d{x:4}\n \t\n.e{x:5}\r\n\r\n.f{x:6}\r\r.g{x:7}\f\f.h{x:8}\n\n\n";

module.exports = { source };
