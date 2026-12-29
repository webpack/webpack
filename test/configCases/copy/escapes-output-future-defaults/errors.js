"use strict";

module.exports = [
	[
		/Copying '.*outside-future\.txt' to '\.\.[\\/]outside-future\.txt' would write outside 'output\.path'/
	],
	[
		/Copying '.*ok\.txt' to 'nested\/\.\.\/\.\.' would write outside 'output\.path'/
	]
];
