"use strict";

const outsideRoutes = require("../../../helpers/outsideRoutes");

/** @import { Configuration, ConfigurationEnv } from "../../../../" */

/** @type {(env: ConfigurationEnv | undefined, options: { testPath: string }) => Configuration} */
module.exports = (env, { testPath }) =>
	outsideRoutes(testPath, "futureDefaults");
