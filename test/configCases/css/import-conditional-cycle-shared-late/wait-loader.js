"use strict";

/** @import { Compilation, LoaderDefinition, NormalModule } from "../../../../" */

// Holds `c.css` back until `b.css` has resolved its import of `a.css`.
/** @type {LoaderDefinition} */
module.exports = function waitLoader(source) {
	const callback = this.async();
	const compilation = /** @type {Compilation} */ (this._compilation);
	const started = Date.now();
	const check = () => {
		for (const module of compilation.modules) {
			const { resource } = /** @type {NormalModule} */ (module);
			if (!/b\.css$/.test(resource || "")) continue;
			const dep = module.dependencies.find((d) => d.type === "css @import");
			if (dep && compilation.moduleGraph.getModule(dep)) {
				return callback(null, source);
			}
		}
		if (Date.now() - started > 5000) {
			return callback(new Error("b.css did not resolve its @import in time"));
		}
		setTimeout(check, 10);
	};
	check();
};
