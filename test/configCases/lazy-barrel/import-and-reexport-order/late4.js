// requests `parse` after `pkg/parse.js` was built for `format` alone
import { parse } from "./pkg/index.js";

export const useParse = () => parse();
