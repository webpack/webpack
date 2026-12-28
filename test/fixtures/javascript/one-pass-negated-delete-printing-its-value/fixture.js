"use strict";
/**
 * Exercises the written guard data without replacing the original input or options.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the canonical result
 * @param {import("../../../helpers/fixture").CheckContext} context the fixture source
 * @returns {ReturnType<import("./checks.cjs")["check"]>} the actual checks
 */
module.exports.deleteAssignmentEffects = (_result, context) =>
	require("./checks.cjs").check(context.source);
