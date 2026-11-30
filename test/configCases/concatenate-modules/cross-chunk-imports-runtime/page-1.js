import "./shared/effect-a.js";
import "./shared/effect-b.js";
import { local } from "./local.js";
import { asset, base, hash } from "./shared/paths.js";
import { assets } from "./shared/uses-paths.js";
import { plain } from "./shared/plain.js";

// page-1.js concatenates local.js and calls the init functions in its imports' places
export const run = () => [asset, base(), hash(), assets.length, plain(), local()];
