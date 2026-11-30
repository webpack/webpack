import "./shared/effect-a.js";
import "./shared/effect-b.js";
import { assets } from "./shared/uses-paths.js";
import { plain } from "./shared/plain.js";

export const run = () => [...assets, plain()];
