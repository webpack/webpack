"use strict";

// Other modules replace these exports with a function reading `this`.
function receiver() {
	return this === undefined ? "bare" : "receiver";
}

require("./direct").cjsWrittenDirect = receiver;

const binding = require("./binding");

binding.cjsWrittenBinding = receiver;

Object.assign(require("./object"), { cjsWrittenObject: receiver });

require("./forward").cjsWrittenForwarded = receiver;
