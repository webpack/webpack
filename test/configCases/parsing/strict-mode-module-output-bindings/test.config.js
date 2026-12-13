"use strict";

// The bundle intentionally keeps strict-mode-reserved bindings, so it must not run.
module.exports.noTests = true;

// The case expects only the errors webpack reports, not a minimizer's.
module.exports.unminified = true;
