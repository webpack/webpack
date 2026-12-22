"use strict";

exports.lateNonAscii = async (source) =>
	source.includes("<g/>") ? source.replace("<g/>", "<g>é</g>") : source;
