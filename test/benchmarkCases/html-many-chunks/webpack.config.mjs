/** @import { Configuration } from "../../.." */

/** @type {Configuration} */
export default {
	entry: "./index.html",
	target: "web",
	experiments: {
		html: true
	},
	// Leave minify off so HtmlModulesPlugin's jsHooks.render isn't drowned by minification.
	optimization: {
		minimize: false
	}
};
