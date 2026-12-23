import { value } from "./no-cycle-peer.js";

export const load = () => import("./no-cycle.js");
throw new Error(`error in ${await value}`);
