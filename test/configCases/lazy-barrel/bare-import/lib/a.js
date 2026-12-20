import "./dep-a.js";
import { shared } from "./shared.js";

export const a = () => `a ${shared()}`;
