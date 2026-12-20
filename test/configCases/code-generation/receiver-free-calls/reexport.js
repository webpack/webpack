// A side effect keeps the module, so the call reaches the export through it.
Date.now();

export { declared as reexported } from "./decl";
export * as namespace from "./decl";
