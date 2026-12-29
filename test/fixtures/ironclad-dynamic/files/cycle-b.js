const a = require("./cycle-a");

exports.name = "b";
// Only what `a` had set when it required this file.
exports.seen = Object.keys(a);
