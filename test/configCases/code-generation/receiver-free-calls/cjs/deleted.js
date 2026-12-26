"use strict";

// Deleting the own export uncovers Object.prototype.toString.
exports.toString = () => "own";
delete exports.toString;
