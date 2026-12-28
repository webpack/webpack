const target = require("./target");

exports.binding = target;
exports.direct = require("./target");
exports.member = require("./target").default;
exports.fn = require("./function");
exports.esModule = require("./es-module");
exports.json = require("./data.json");
