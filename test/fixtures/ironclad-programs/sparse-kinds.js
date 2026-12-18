"use strict";

// A record whose field names a kind its own file declares, read from
// `sparse-items.js`, which does not import the kind.

/** @typedef {"yaml" | "toml"} Kind */
/** @typedef {{ kinds: Kind[], count: number }} Spans */

/**
 * @param {Borrowed<Spans>} spans the spans
 * @returns {string} its kinds, joined by commas
 */
const kindsOf = (spans) => {
	let out = `${spans.count}`;
	for (const kind of spans.kinds) out += `,${kind}`;
	return out;
};

module.exports = { kindsOf };
