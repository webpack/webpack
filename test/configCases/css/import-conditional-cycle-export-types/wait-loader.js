"use strict";

/** @import { Compilation, LoaderDefinition, NormalModule } from "../../../../" */

// Holds `c.css` back until `b.css` has resolved its import of `a.css`.
/** @type {LoaderDefinition} */
module.exports = function waitLoader(source) {
	const callback = this.async();
	const compilation = /** @type {Compilation} */ (this._compilation);
	const started = Date.now();
	let done = false;
	const check = () => {
		if (done) return;
		for (const module of compilation.modules) {
			const { resource } = /** @type {NormalModule} */ (module);
			if (!/b\.css$/.test(resource || "")) continue;
			// Not `getModule`, which remembers an unresolved dependency as missing
			for (const connection of compilation.moduleGraph.getOutgoingConnections(
				module
			)) {
				if (
					connection.dependency &&
					connection.dependency.type === "css @import"
				) {
					done = true;
					return callback(null, source);
				}
			}
		}
		// Releasing `c.css` now would not test the order the case is about
		if (Date.now() - started > 5000) {
			done = true;
			return callback(
				new Error("b.css did not resolve its import of a.css in time")
			);
		}
		setTimeout(check, 10);
	};
	// The imported module starts building once the import is resolved
	compilation.hooks.buildModule.tap("wait-loader", check);
	check();
};
