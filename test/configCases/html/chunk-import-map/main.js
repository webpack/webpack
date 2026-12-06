import { greet } from "./shared.js";

greet("main");
export const load = () => import("./lazy.js");
