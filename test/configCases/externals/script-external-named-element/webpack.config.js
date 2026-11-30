"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	externals: {
		myExternal: "script myGlobal@https://test.cases/path/external.js",
		myNamespacedExternal:
			"script myNamespace.lib@https://test.cases/path/namespaced.js",
		myFormExternal: "script myForm.lib@https://test.cases/path/form.js",
		myLexicalExternal: "script myLexical@https://test.cases/path/lexical.js",
		myDeepExternal: "script myDeep.maps.places@https://test.cases/path/deep.js",
		myWindowExternal: "script window.myWin@https://test.cases/path/win.js"
	},
	optimization: {
		minimize: false
	}
};
