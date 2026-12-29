import * as ns from "./barrel";

export const has = () => "format" in ns;
export const parse = () => ("parse" in ns ? ns.parse() : "fallback");
export const own = () => ns.own;
