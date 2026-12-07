import { createRequire } from "module";

// Top-level await keeps it an ES module even where require() loads ES modules
const createConfigs = await Promise.resolve(
	createRequire(import.meta.url)("./webpack.config.js")
);

export default createConfigs;
