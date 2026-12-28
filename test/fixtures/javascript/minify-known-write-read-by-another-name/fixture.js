"use strict";

/**
 * Reads only the written fixture data; no source or option prefix is replaced.
 * @param {Parameters<import("../../../helpers/fixture").Check>[0]} _result the canonical print
 * @param {import("../../../helpers/fixture").CheckContext} context the unchanged original fixture
 * @returns {ReturnType<import("./checks.cjs")["check"]>} the exercised owner and runtime checks
 */
module.exports.discardedCompoundData = (_result, context) =>
	require("./checks.cjs").check(context.source);
