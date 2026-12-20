// A side effect keeps the module, so the call reaches the export through it.
globalThis.receiverFreeReexported = true;

export { declared as reexported } from "./decl";
export * as namespace from "./decl";
