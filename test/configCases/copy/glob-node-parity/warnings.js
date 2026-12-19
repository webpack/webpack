"use strict";

// the patterns `fs.globSync` matches no file with copy none either
module.exports = [
	[/'tree\/flat\/\*\*\/\.\.\/\*\.txt' pattern .* copied no file/],
	[
		/'tree\/src\/sub\/deep\/deeper\/\*\*\/\.\.\/\.\.\/\.\.\/\*\.txt' pattern .* copied no file/
	],
	[/'tree\/lib\/x\/\*\*\/\.\.\/\.\.\/\*\.txt' pattern .* copied no file/],
	[/'tree\/src\/sub\/deep\/\*\.txt' pattern .* copied no file/],
	[/'tree\/src\/sub\/b\.txt' pattern .* copied no file/],
	[/'tree\/src\/sub\/deep' pattern .* copied no file/],
	[/'tree\/src\/sub\/\*\*\/\.\.\/\*\.txt' pattern .* copied no file/]
];
