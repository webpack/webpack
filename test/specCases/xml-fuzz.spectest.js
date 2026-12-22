"use strict";

const {
	addFuzzReports,
	countFrom,
	searchFindings,
	seedsFrom
} = require("../helpers/fuzzFindings");
const { createRandom } = require("../helpers/jsFuzzProgram");
const { invariantFindings } = require("../helpers/syntaxInvariants");
const { purityRelation } = require("../helpers/syntaxInvariants/relations");
const xmlInvariants = require("../helpers/syntaxInvariants/xml");
const { createXmlDocumentGenerator } = require("../helpers/xmlFuzzDocument");

/** @import { Broken } from "../helpers/fuzzFindings.js" */

const SEEDS = seedsFrom("XML_FUZZ_SEED", [1, 2, 3, 4, 5, 6, 7, 8]);
const INPUTS_PER_SEED = countFrom("XML_FUZZ_INPUTS", 120);
const FINDINGS_PER_SEED = countFrom("XML_FUZZ_FINDINGS", 3);
const CHECK_IDEMPOTENCE = process.env.XML_FUZZ_CHECK_IDEMPOTENCE !== "0";
// Grows with the inputs, for a long search.
const SEED_TIMEOUT = Math.max(300000, INPUTS_PER_SEED * 1000);

/**
 * @param {string} source a document
 * @returns {Broken[]} every relation it breaks
 */
const brokenBy = (source) =>
	invariantFindings(xmlInvariants, [["fuzz", source]])
		.filter((one) => CHECK_IDEMPOTENCE || one.report.relation !== "idempotence")
		.map(({ preset, report }) => ({
			relation: report.relation,
			preset,
			what: `${report.what}\n${report.repro}`
		}));

describe("XML fuzzer", () => {
	it("should write the same documents for the same seed", () => {
		const first = createXmlDocumentGenerator(1, createRandom);
		const again = createXmlDocumentGenerator(1, createRandom);
		const documents = [first(), first()];

		expect([again(), again()]).toEqual(documents);
		expect(createXmlDocumentGenerator(2, createRandom)()).not.toBe(
			documents[0]
		);
	});

	for (const seed of SEEDS) {
		it(
			`should hold parse and print invariants over generated xml: seed ${seed}`,
			async () => {
				expect(
					await searchFindings(
						`Seed ${seed}`,
						createXmlDocumentGenerator(seed, createRandom),
						brokenBy,
						{ sources: INPUTS_PER_SEED, findings: FINDINGS_PER_SEED }
					)
				).toEqual([]);
			},
			SEED_TIMEOUT
		);

		it(
			`should read each document alike after all the others: seed ${seed}`,
			() => {
				const next = createXmlDocumentGenerator(seed, createRandom);
				const { reports } = purityRelation(
					Array.from({ length: INPUTS_PER_SEED }, () => {
						const source = next();
						return {
							what: JSON.stringify(source),
							digest: () => xmlInvariants.digest(source)
						};
					})
				);
				addFuzzReports(
					reports.map(({ relation, what, repro }) => ({
						finding: relation,
						body: `Seed ${seed}: ${what}\n\n${repro}`
					}))
				);
				expect(reports).toEqual([]);
			},
			SEED_TIMEOUT
		);
	}
});
