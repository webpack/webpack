"use strict";

module.exports = [
	[
		/a "base64" digest in a filename template can put "\/" in a hash, and the asset "[^"]+\.js" has a hash in its name.*Use "base64url" in the template instead/
	],
	[/a "base64" digest in a filename template.*asset "rehash\.[^"]+\.js"/]
];
