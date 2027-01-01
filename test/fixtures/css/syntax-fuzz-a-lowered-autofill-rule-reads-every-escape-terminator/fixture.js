"use strict";

module.exports = {
	source: () =>
		[" ", "\t", "\n", "\f", "\r", "\r\n"]
			.map((end, at) => `.a${at}:autofill,:n\\6f${end}t(.b){color:red}`)
			.join("\n")
};
