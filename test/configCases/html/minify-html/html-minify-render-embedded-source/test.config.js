"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	afterExecute(options) {
		const [{ offers }] = options.optimization.minimizer;
		/** @type {Record<string, string>} */
		const pages = {};
		for (const name of Object.keys(offers)) {
			pages[name] = fs.readFileSync(
				path.join(options.output.path, name),
				"utf8"
			);
		}
		expect(pages).toMatchSnapshot("html-minify-render-embedded-source");

		// An answer replaces only the body it was asked about; a placeholder
		// stands where an `<svg>` offers its own attribute values.
		const svgOffers = [
			'css/block-contents:"color: red"',
			'svg/foreign-element:"<svg><rect\\u00000:0\\u0000/></svg>"'
		];
		// A tag printed twice offers its values twice, a merged one only once.
		const tagOffers = [
			'css/block-contents:"color: red"',
			'javascript/event-handler:"a( 1 )"'
		];
		const clonedOffers = [...tagOffers, 'css:"a { color: red }"'];
		expect(offers).toEqual({
			"svg-style-quoted.answers.html": [],
			"svg-style-quoted.offers.html": svgOffers,
			"svg-style-bare.answers.html": [],
			"svg-style-bare.offers.html": [
				'css/block-contents:"color:red"',
				'svg/foreign-element:"<svg><rect\\u00000:0\\u0000 /></svg>"'
			],
			"srcdoc-name-opening.offers.html": ['html/srcdoc:"<p>a</p>"'],
			"style-name-opening.offers.html": ['css/block-contents:"color: red"'],
			"style-spaced.offers.html": ['css/block-contents:"color: red"'],
			"style-inner-space.offers.html": ['css/block-contents:"margin: 0 auto"'],
			"srcdoc-after-slash.declines.html": [],
			"srcdoc-after-slash.offers.html": ['html/srcdoc:"<p>a</p>"'],
			"style-after-slash.offers.html": ['css/block-contents:"color: red"'],
			"style-data-url.offers.html": [
				"css/block-contents:\"background:url('data:text/css,  .q  {  color : red  }  ')\""
			],
			"style-then-slash.offers.html": ['css/block-contents:"color: red"'],
			"srcdoc-quoted-entities.declines-later.html": [],
			"handler-top-level.answers.html": [],
			"handler-top-level.offers.html": [
				'javascript/event-handler:"return  false"'
			],
			"srcdoc-bare.declines-later.html": [],
			"cloned-tag.answers-later.html": [],
			"cloned-tag.offers.html": [...clonedOffers, ...clonedOffers],
			"merged-body.answers-later.html": [],
			"merged-body.offers.html": tagOffers,
			"cloned-tag.answers-later-quoted.html": [],
			"cloned-before-equals.empty-later.html": [],
			"merged-first-body.answers-later.html": []
		});
	}
};
