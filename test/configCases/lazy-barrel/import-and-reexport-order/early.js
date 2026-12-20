// requests `parse` before `pkg/parse.js` is built
import { parse } from "./pkg/index.js";

export const useParse = () => parse();
