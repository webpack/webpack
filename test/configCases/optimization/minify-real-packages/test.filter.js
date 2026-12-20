"use strict";

// Eta's published build requires Node 20; the scenarios also bundle modern three.
module.exports = () => Number(process.versions.node.split(".", 1)[0]) >= 20;
