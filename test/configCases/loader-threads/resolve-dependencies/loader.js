"use strict";

const path = require("path");

/** @type {import("../../../../").LoaderDefinition} */
module.exports = function () {
	const callback = this.async();

	this.getResolve()(this.context, "./dep", (error, result) => {
		if (error) {
			callback(error);
			return;
		}
		const seen = this.getDependencies().includes(
			/** @type {string} */ (result)
		);
		this.getResolve()(this.context, "./missing-dep", () => {
			const missing = this.getMissingDependencies().some(
				(file) => path.basename(file) === "missing-dep"
			);
			this.clearDependencies();
			callback(
				null,
				`module.exports = ${JSON.stringify({
					seen,
					missing,
					cleared: this.getDependencies().length === 0
				})};`
			);
		});
	});
};
