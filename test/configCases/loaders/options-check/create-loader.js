"use strict";

/** @import { Schema } from "schema-utils" */

const schema = /** @type {Schema} */ (require("./loader.options.json"));

/**
 * @param {(options: { name: string }) => boolean} check precompiled check of the schema
 * @param {boolean=} lazy pass a function returning the schema rather than the schema
 * @returns {import("../../../../").LoaderDefinition<{ name: string }>} loader
 */
module.exports = (check, lazy) =>
	function loader() {
		/** @type {{ name: string }[]} */
		const checked = [];
		// Validating reads the schema, so no read means `schema-utils` never ran
		let schemaRead = false;
		const recorded = new Proxy(schema, {
			get(target, key) {
				schemaRead = true;
				return Reflect.get(target, key);
			}
		});
		const options = this.getOptions(
			lazy
				? () => {
						schemaRead = true;
						return recorded;
					}
				: recorded,
			// typed by the options, as a loader typing its own check would
			(/** @type {{ name: string }} */ value) => {
				checked.push(value);
				return check(value);
			}
		);

		return `module.exports = ${JSON.stringify({ options, checked, schemaRead })}`;
	};
