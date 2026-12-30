"use strict";

/**
 * @param {unknown} value any value
 * @returns {string} what conditions take it as
 */
const truth = (value) => {
	const all = [];
	if (value) all.push("if");
	all.push(!value, value ? 1 : 2, value && 3, value || 4, Boolean(value));
	while (value) {
		all.push("while");
		break;
	}
	return all.map((item) =>
		/^[sf]/.test(typeof item) && typeof item !== "string"
			? typeof item
			: `${item}`
	);
};

exports.truths = () =>
	[
		0,
		-0,
		NaN,
		1,
		-1,
		0.5,
		Infinity,
		"",
		"0",
		"a".repeat(0),
		`${"a".repeat(30)}${"b".repeat(30)}`,
		0n,
		-0n,
		1n,
		-(2n ** 70n),
		10n - 10n,
		null,
		undefined,
		true,
		false,
		[],
		{},
		() => 1,
		Symbol(""),
		/a/
	].map(truth);
