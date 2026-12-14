"use strict";

module.exports = {
	mode: "production",
	experiments: { futureDefaults: true },
	optimization: {
		minimizer: ["..."],
		minimize: {
			javascript: {
				keep_fnames: /^preserved$/,
				keep_classnames: /^preservedClass$/
			}
		}
	}
};
