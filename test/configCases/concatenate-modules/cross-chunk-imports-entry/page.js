import { count, increment, name, value } from "./shared.js";
import { base } from "./paths.js";

export const run = () => [name(), increment(), count, base(), value()];
