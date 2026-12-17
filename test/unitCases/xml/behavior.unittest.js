"use strict";

const { INVARIANT_BUDGET, fixture } = require("../../helpers/fixture");
const { renderBehavior } = require("../../helpers/syntaxInvariants/behavior");
const { POLICED_PAGE, compareXml } = require("../../helpers/syntaxEquivalence");
const launchBrowser = require("../../helpers/launchBrowser");
const SourceProcessor = require("../../../lib/util/SourceProcessor");
const htmlLanguage = require("../../../lib/html/language");
const { parser } = require("../../../lib/html/syntax");

/** @typedef {import("../../helpers/syntaxInvariants/relations").Report} Report */

// The `behavior` relation passes a print only where the browser draws it pixel
// for pixel as the source, so it is held here to prints that draw otherwise.
describe("XML behavior relation", () => {
	const renders = renderBehavior("xml");
	const source = fixture("xml", "svg-path-data-closes-subpaths");

	afterAll(() => renders.close());

	it("passes the source itself", async () => {
		expect(await renders.difference(source, source)).toEqual([]);
	}, 60000);

	it("passes a print that spells a paint otherwise", async () => {
		expect(
			await renders.difference(
				source,
				source.replace('stroke="red"', 'stroke="#f00"')
			)
		).toEqual([]);
	}, 60000);

	it("ignores invisible color differences at low opacity", async () => {
		const faint = fixture("xml", "svg-structure-drops-initial-values").replace(
			'<rect width="1" height="1" fill="black"/>',
			'<rect width="100" height="100" fill="red" opacity=".004"/>'
		);
		expect(
			await renders.difference(
				faint,
				faint.replace(
					'<rect width="100" height="100" fill="red" opacity=".004"/>',
					'<rect width="100" height="100" fill="blue" opacity=".004"/>'
				)
			)
		).toEqual([]);
	}, 60000);

	it("reports differences visible against a white background", async () => {
		const source = fixture("xml", "svg-structure-drops-initial-values").replace(
			'<rect width="1" height="1" fill="black"/>',
			'<rect width="100" height="100" fill="black" opacity=".47"/>'
		);
		const printed = source
			.replace('fill="black"', 'fill="#646464"')
			.replace('opacity=".47"', 'opacity=".31"');
		const reports = /** @type {Report[]} */ (
			await renders.difference(source, printed)
		);
		expect(reports.map(({ what }) => what)).toEqual(["draws otherwise"]);
	}, 60000);

	it("reports opacity changes", async () => {
		const source =
			'<svg xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" opacity=".5"/></svg>';
		const reports = /** @type {Report[]} */ (
			await renders.difference(
				source,
				source.replace('opacity=".5"', 'opacity=".8"')
			)
		);
		expect(reports.map(({ what }) => what)).toEqual(["draws otherwise"]);
	}, 60000);

	it.each(["png", "gif", "jpg"])(
		"paints Scour's embedded %s raster",
		async (format) => {
			const source = fixture("xml", "svg-scour-embedded-rasters");
			const withoutImage = source.replace(
				new RegExp(`<image id="${format}"[^>]*/>`),
				""
			);
			const reports = /** @type {Report[]} */ (
				await renders.difference(source, withoutImage)
			);
			expect(reports.map(({ what }) => what)).toEqual(["draws otherwise"]);
		},
		60000
	);

	it("reports a paint drawn otherwise", async () => {
		const reports = /** @type {Report[]} */ (
			await renders.difference(
				source,
				source.split('stroke="red"').join('stroke="blue"')
			)
		);
		expect(reports.map(({ what }) => what)).toEqual(["draws otherwise"]);
		expect(reports[0].repro).toMatch(
			/^ {4}\d+ pixels draw otherwise, first at /
		);
	}, 60000);

	it("reports a shape moved", async () => {
		const reports = /** @type {Report[]} */ (
			await renders.difference(
				source,
				source.replace("M0 0h10v10H0z", "M0 0h20v10H0z")
			)
		);
		expect(reports).toHaveLength(1);
	}, 60000);

	it("reports a print drawn at another size", async () => {
		const reports = /** @type {Report[]} */ (
			await renders.difference(
				source,
				source.replace("<svg", '<svg width="32" height="16"')
			)
		);
		expect(reports.map(({ repro }) => repro.trim())).toEqual([
			"draws at 300x150 -> 32x16"
		]);
	}, 60000);

	it("reports a print that parses as no SVG document", async () => {
		const reports = /** @type {Report[]} */ (
			await renders.difference(source, source.replace("<svg", "<svg<"))
		);
		expect(reports.map(({ repro }) => repro.trim())).toEqual([
			"the print parses as no SVG document"
		]);
	}, 60000);

	it("answers nothing for a document no browser draws", async () => {
		const plain = fixture(
			"xml",
			"source-processor-svg-minification-should-preserve-foreign-namespaces-unknown"
		);
		expect(await renders.difference(plain, `${plain}\n`)).toBeNull();
		expect(await renders.difference(plain, plain)).toBeNull();
	}, 60000);

	it("answers nothing for a source past the budget", async () => {
		const large = source + " ".repeat(INVARIANT_BUDGET);
		expect(await renders.difference(large, source)).toBeNull();
	});
});

describe("XML DOM equivalence", () => {
	/** @type {import("playwright-core").Browser} */
	let browser;
	/** @type {import("playwright-core").Page} */
	let page;

	beforeAll(async () => {
		browser = await launchBrowser();
		page = await browser.newPage();
		await page.setContent(POLICED_PAGE);
	}, 120000);

	afterAll(async () => {
		if (browser) await browser.close();
	});

	it("ignores comments, attribute order and CDATA spelling", async () => {
		const [report] = await page.evaluate(compareXml, [
			{
				name: "same",
				before:
					'<?xml version="1.0"?><root xmlns="urn:x" b="&amp;" a="1">left<!-- note --><![CDATA[&right]]><x/></root>',
				after:
					'<root a="1" b="&amp;" xmlns="urn:x">left&amp;right<x></x></root>'
			}
		]);
		expect(report).toEqual({ name: "same", difference: "" });
	});

	it("reports changed text, namespaces, attributes, instructions and document types", async () => {
		const reports = await page.evaluate(compareXml, [
			{ name: "text", before: "<a>one</a>", after: "<a>two</a>" },
			{
				name: "namespace",
				before: '<a xmlns="urn:one"/>',
				after: '<a xmlns="urn:two"/>'
			},
			{ name: "attribute", before: '<a x="1"/>', after: '<a x="2"/>' },
			{ name: "instruction", before: "<?test one?><a/>", after: "<a/>" },
			{ name: "doctype", before: "<!DOCTYPE a><a/>", after: "<a/>" }
		]);
		expect(reports).toEqual(
			["text", "namespace", "attribute", "instruction", "doctype"].map(
				(name) => ({ name, difference: expect.stringMatching(/^node \d+:/) })
			)
		);
	});

	it("distinguishes malformed inputs from malformed prints", async () => {
		expect(
			await page.evaluate(compareXml, [
				{ name: "source", before: "<a>", after: "<a/>" },
				{ name: "print", before: "<a/>", after: "<a>" },
				{
					name: "element",
					before:
						'<root><parsererror xmlns="http://www.w3.org/1999/xhtml"/></root>',
					after:
						'<root><parsererror xmlns="http://www.w3.org/1999/xhtml"/></root>'
				}
			])
		).toEqual([
			{ name: "source", difference: null },
			{ name: "print", difference: "the print is not well-formed XML" },
			{ name: "element", difference: "" }
		]);
	});

	it.each([
		"source-processor-xml-under-an-internal-dtd-subset-prints-attribute-list",
		"xml-syntax-parsing-should-normalize-an-xml-attribute-first-read-after-the-parse",
		"xml-nested-whitespace-entity"
	])("preserves browser attribute values for %s", async (name) => {
		const before = fixture("xml", name);
		const after = new SourceProcessor(htmlLanguage).processSync(before, {
			xml: true,
			mode: "minify"
		}).code;
		expect(await page.evaluate(compareXml, [{ name, before, after }])).toEqual([
			{ name, difference: "" }
		]);
	});

	it("escapes undeclared entities even when the DTD declares another entity", async () => {
		const before = fixture(
			"xml",
			"xml-syntax-parsing-should-expose-xml-attribute-values-through-the-shared-path"
		);
		const { code } = new SourceProcessor(htmlLanguage).processSync(before, {
			xml: true,
			mode: "minify"
		});
		const result = await page.evaluate((xml) => {
			const root = new DOMParser().parseFromString(
				xml,
				"application/xml"
			).documentElement;
			return { name: root.localName, value: root.getAttribute("value") };
		}, code);
		expect(result.name).toBe("Root");
		expect(result.value).toContain("&nbsp;");
	});

	it.each([
		"xml-attribute-undeclared-reference",
		"xml-attribute-invalid-character-reference"
	])(
		"repairs a malformed reference beside a whitespace entity in %s",
		async (name) => {
			const before = fixture("xml", name);
			const { code } = new SourceProcessor(htmlLanguage).processSync(before, {
				xml: true,
				mode: "minify"
			});
			const rootName = await page.evaluate(
				(xml) =>
					new DOMParser().parseFromString(xml, "application/xml")
						.documentElement.localName,
				code
			);
			expect(rootName).toBe("r");
		}
	);

	it("prints an explicitly edited DTD-normalized attribute", async () => {
		const before = fixture(
			"xml",
			"source-processor-xml-under-an-internal-dtd-subset-prints-attribute-list"
		);
		const processor = new SourceProcessor(htmlLanguage);
		processor.use({
			[parser.NodeType.Element]: (path) => {
				if (path.name() === "d") {
					path.setValue("3 4", path.fieldNamed(parser.Field.attributes, "a"));
				}
			}
		});
		const { code } = processor.processSync(before, {
			xml: true,
			mode: "minify"
		});
		expect(
			await page.evaluate(
				(xml) =>
					new DOMParser()
						.parseFromString(xml, "application/xml")
						.documentElement.getAttribute("a"),
				code
			)
		).toBe("3 4");
	});

	it("prints the normalized value once a visitor removes the DTD", async () => {
		const before = fixture("xml", "xml-attribute-normalized-by-a-removed-dtd");
		const processor = new SourceProcessor(htmlLanguage);
		processor.use({
			[parser.NodeType.Doctype]: (path) => path.remove()
		});
		const { code } = processor.processSync(before, {
			xml: true,
			mode: "minify"
		});
		expect(
			await page.evaluate(
				(xml) =>
					new DOMParser()
						.parseFromString(xml, "application/xml")
						.documentElement.getAttribute("a"),
				code
			)
		).toBe("1 2");
	});
});
