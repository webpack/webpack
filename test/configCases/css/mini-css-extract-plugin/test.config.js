"use strict";

module.exports = {
	// The case reads the stylesheets webpack generates.
	unminified: true,
	findBundle() {
		return [
			"asset-modules_css.chunk.js",
			"multiple-at-charset_js-multiple-at-charset-a_css-multiple-at-charset-b_css.chunk.js",
			"media-at-rule_css.chunk.js",
			"layer-at-rule_js-layer-at-rule_css.chunk.js",
			"supports-at-rule_js-supports-at-rule_css.chunk.js",
			"fonts_css.chunk.js",
			"style_module_css.chunk.js",
			"nested_js-nested-a_css-nested-b_css-nested-component_css.chunk.js",
			"match-resource-url_js-virtual_css_source_txt.chunk.js",
			"shared-import-c_css.chunk.js",
			"shared-import_js.chunk.js",
			"async-different-order-one_js.chunk.js",
			"async-different-order-two_js.chunk.js",
			"async-different-order_js.chunk.js",
			"composes-async-1.chunk.js",
			"composes-async-2.chunk.js",
			"composes-async_js.chunk.js",
			"local-at-import-with-media_css.chunk.js",
			"at-import-in-the-entry_js-at-import-in-the-entry-a_css-at-import-in-the-entry-b_css.chunk.js",
			"at-import-chain_js-at-import-chain-a_css-at-import-chain-b_css.chunk.js",
			"content-entries-one_js.chunk.js",
			"content-entries-two_js.chunk.js",
			"bundle0.js"
		];
	}
};
