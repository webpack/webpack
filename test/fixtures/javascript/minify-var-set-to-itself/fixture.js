"use strict";

/**
 * Uses written fixture data without replacing the original source or option prefix.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the canonical print
 * @param {import("../../../helpers/fixture").CheckContext} context the original fixture
 * @returns {ReturnType<import("./checks.cjs")["check"]>} the exercised checks
 */
module.exports.selfInitializerData = (_result, context) =>
	require("./checks.cjs").check(context.source);
