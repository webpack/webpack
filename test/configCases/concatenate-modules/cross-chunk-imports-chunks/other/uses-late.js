// imports no module that reads the runtime, but deep's scope passes it to every init
import { late } from "../deep/late.js";

export const usesLate = () => late();
