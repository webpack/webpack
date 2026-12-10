import { createRequire } from "module";

export default createRequire(import.meta.url)("./webpack.config.js");
