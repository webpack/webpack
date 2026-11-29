"use strict";

// Only a browser loads the page's scripts, the runtime that sees the edit.
module.exports = (config) => config.target === "web";
