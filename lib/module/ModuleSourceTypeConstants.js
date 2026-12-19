/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * @type {Readonly<"javascript">}
 */
const JAVASCRIPT_TYPE = "javascript";

/**
 * @type {Readonly<"runtime">}
 */
const RUNTIME_TYPE = "runtime";

/**
 * @type {Readonly<"webassembly">}
 */
const WEBASSEMBLY_TYPE = "webassembly";

/**
 * @type {Readonly<"asset">}
 */
const ASSET_TYPE = "asset";

/**
 * @type {Readonly<"asset-url">}
 */
const ASSET_URL_TYPE = "asset-url";

/**
 * @type {Readonly<"css">}
 */
const CSS_TYPE = "css";

/**
 * @type {Readonly<"css-import">}
 */
const CSS_IMPORT_TYPE = "css-import";

/**
 * @type {Readonly<"css-text">}
 */
const CSS_TEXT_TYPE = "css-text";

/**
 * @type {Readonly<"html">}
 */
const HTML_TYPE = "html";

/**
 * @type {Readonly<"share-init">}
 */
const SHARED_INIT_TYPE = "share-init";

/**
 * @type {Readonly<"remote">}
 */
const REMOTE_GENERATOR_TYPE = "remote";

/**
 * @type {Readonly<"consume-shared">}
 */
const CONSUME_SHARED_GENERATOR_TYPE = "consume-shared";

/**
 * @type {Readonly<"unknown">}
 */
const UNKNOWN_TYPE = "unknown";

/**
 * Defines the all types type used by this module.
 * @typedef {typeof JAVASCRIPT_TYPE | typeof RUNTIME_TYPE | typeof WEBASSEMBLY_TYPE | typeof ASSET_TYPE | typeof ASSET_URL_TYPE | typeof CSS_TYPE | typeof CSS_IMPORT_TYPE | typeof CSS_TEXT_TYPE | typeof HTML_TYPE | typeof SHARED_INIT_TYPE | typeof REMOTE_GENERATOR_TYPE | typeof CONSUME_SHARED_GENERATOR_TYPE | typeof UNKNOWN_TYPE} AllTypes
 */

/**
 * @type {ReadonlySet<never>}
 */
const NO_TYPES = new Set();

/**
 * @type {ReadonlySet<"asset">}
 */
const ASSET_TYPES = new Set([ASSET_TYPE]);

/**
 * @type {ReadonlySet<"asset" | "javascript" | "asset">}
 */
const ASSET_AND_JAVASCRIPT_TYPES = new Set([ASSET_TYPE, JAVASCRIPT_TYPE]);

/**
 * @type {ReadonlySet<"asset-url" | "asset">}
 */
const ASSET_AND_ASSET_URL_TYPES = new Set([ASSET_TYPE, ASSET_URL_TYPE]);

/**
 * @type {ReadonlySet<"javascript" | "asset-url" | "asset">}
 */
const ASSET_AND_JAVASCRIPT_AND_ASSET_URL_TYPES = new Set([
	ASSET_TYPE,
	JAVASCRIPT_TYPE,
	ASSET_URL_TYPE
]);

/**
 * @type {ReadonlySet<"javascript">}
 */
const JAVASCRIPT_TYPES = new Set([JAVASCRIPT_TYPE]);

/**
 * @type {ReadonlySet<"javascript" | "asset-url">}
 */
const JAVASCRIPT_AND_ASSET_URL_TYPES = new Set([
	JAVASCRIPT_TYPE,
	ASSET_URL_TYPE
]);

/**
 * @type {ReadonlySet<"javascript" | "css">}
 */
const JAVASCRIPT_AND_CSS_TYPES = new Set([JAVASCRIPT_TYPE, CSS_TYPE]);

/**
 * @type {ReadonlySet<"css">}
 */
const CSS_TYPES = new Set([CSS_TYPE]);

/**
 * @type {ReadonlySet<"asset-url">}
 */
const ASSET_URL_TYPES = new Set([ASSET_URL_TYPE]);

/**
 * @type {ReadonlySet<"css-text">}
 */
const CSS_TEXT_TYPES = new Set([CSS_TEXT_TYPE]);

/**
 * @type {ReadonlySet<"javascript" | "css-text">}
 */
const JAVASCRIPT_AND_CSS_TEXT_TYPES = new Set([JAVASCRIPT_TYPE, CSS_TEXT_TYPE]);
/**
 * @type {ReadonlySet<"css-import">}
 */
const CSS_IMPORT_TYPES = new Set([CSS_IMPORT_TYPE]);

/**
 * @type {ReadonlySet<"html">}
 */
const HTML_TYPES = new Set([HTML_TYPE]);

/**
 * @type {ReadonlySet<"webassembly">}
 */
const WEBASSEMBLY_TYPES = new Set([WEBASSEMBLY_TYPE]);

/**
 * @type {ReadonlySet<"runtime">}
 */
const RUNTIME_TYPES = new Set([RUNTIME_TYPE]);

/**
 * @type {ReadonlySet<"remote" | "share-init">}
 */
const REMOTE_AND_SHARE_INIT_TYPES = new Set([
	REMOTE_GENERATOR_TYPE,
	SHARED_INIT_TYPE
]);

/**
 * @type {ReadonlySet<"consume-shared">}
 */
const CONSUME_SHARED_TYPES = new Set([CONSUME_SHARED_GENERATOR_TYPE]);

/**
 * @type {ReadonlySet<"share-init">}
 */
const SHARED_INIT_TYPES = new Set([SHARED_INIT_TYPE]);

module.exports.ASSET_AND_ASSET_URL_TYPES = ASSET_AND_ASSET_URL_TYPES;
module.exports.ASSET_AND_JAVASCRIPT_AND_ASSET_URL_TYPES =
	ASSET_AND_JAVASCRIPT_AND_ASSET_URL_TYPES;
module.exports.ASSET_AND_JAVASCRIPT_TYPES = ASSET_AND_JAVASCRIPT_TYPES;
module.exports.ASSET_TYPE = ASSET_TYPE;
module.exports.ASSET_TYPES = ASSET_TYPES;
module.exports.ASSET_URL_TYPE = ASSET_URL_TYPE;
module.exports.ASSET_URL_TYPES = ASSET_URL_TYPES;
module.exports.CONSUME_SHARED_TYPES = CONSUME_SHARED_TYPES;
module.exports.CSS_IMPORT_TYPE = CSS_IMPORT_TYPE;
module.exports.CSS_IMPORT_TYPES = CSS_IMPORT_TYPES;
module.exports.CSS_TEXT_TYPE = CSS_TEXT_TYPE;
module.exports.CSS_TEXT_TYPES = CSS_TEXT_TYPES;
module.exports.CSS_TYPE = CSS_TYPE;
module.exports.CSS_TYPES = CSS_TYPES;
module.exports.HTML_TYPE = HTML_TYPE;
module.exports.HTML_TYPES = HTML_TYPES;
module.exports.JAVASCRIPT_AND_ASSET_URL_TYPES = JAVASCRIPT_AND_ASSET_URL_TYPES;
module.exports.JAVASCRIPT_AND_CSS_TEXT_TYPES = JAVASCRIPT_AND_CSS_TEXT_TYPES;
module.exports.JAVASCRIPT_AND_CSS_TYPES = JAVASCRIPT_AND_CSS_TYPES;
module.exports.JAVASCRIPT_TYPE = JAVASCRIPT_TYPE;
module.exports.JAVASCRIPT_TYPES = JAVASCRIPT_TYPES;
module.exports.NO_TYPES = NO_TYPES;
module.exports.REMOTE_AND_SHARE_INIT_TYPES = REMOTE_AND_SHARE_INIT_TYPES;
module.exports.RUNTIME_TYPE = RUNTIME_TYPE;
module.exports.RUNTIME_TYPES = RUNTIME_TYPES;
module.exports.SHARED_INIT_TYPE = SHARED_INIT_TYPE;
module.exports.SHARED_INIT_TYPES = SHARED_INIT_TYPES;
module.exports.UNKNOWN_TYPE = UNKNOWN_TYPE;
module.exports.WEBASSEMBLY_TYPE = WEBASSEMBLY_TYPE;
module.exports.WEBASSEMBLY_TYPES = WEBASSEMBLY_TYPES;
