// sloppy CommonJS stays outside the concatenation; like a Module Federation
// eager consume, it drops its cache entry, so each require() runs it again
require("./counter").evaluations++;
module.exports = { value: 42 };
delete require.cache[require.resolve("./shared.js")];
