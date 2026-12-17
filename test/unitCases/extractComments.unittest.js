"use strict";

const { extractComments } = require("webpack").util;

describe("extractComments", () => {
	it.each(["g", "y"])(
		"keeps every comment a pattern with the %s flag matches",
		(flags) => {
			const keep = extractComments.keepCondition(
				new RegExp(".*@license", flags),
				() => false
			);
			expect(
				["! @license a", "! @license b", "ordinary"].map((comment) =>
					keep(comment)
				)
			).toEqual([true, true, false]);
		}
	);

	it.each(["g", "y"])(
		"extracts every comment a condition with the %s flag matches",
		(flags) => {
			const extraction =
				/** @type {NonNullable<ReturnType<typeof extractComments.extractComments>>} */ (
					extractComments.extractComments(
						new RegExp(".*@license", flags),
						false,
						{
							open: "/*",
							close: "*/",
							some: () => false,
							unstated: () => false
						}
					)
				);
			for (const comment of ["! @license a", "! @license b"]) {
				extraction.comments(comment, 1, 0);
			}
			expect(extraction.extracted).toEqual([
				"/*! @license a*/",
				"/*! @license b*/"
			]);
		}
	);
});
