"use strict";

/** @import { LoaderContext } from "../../../../" */

/** @this {LoaderContext<unknown>} */
module.exports = function loader() {
	return `export default ${JSON.stringify({
		resourcePath: this.resourcePath,
		resourceQuery: this.resourceQuery,
		resourceFragment: this.resourceFragment
	})};`;
};
