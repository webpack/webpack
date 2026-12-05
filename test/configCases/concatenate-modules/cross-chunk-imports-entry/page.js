import { count, increment, name } from "./shared.js";
import { base } from "./paths.js";

export const run = () => [name(), increment(), count, base()];
