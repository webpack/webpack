import { joined } from "./joined";
import { mentioned } from "./mentioned";
import { unprefixed } from "./unprefixed";

export const a = /* mentions #__PURE__ */ mentioned();
export const b = /*#__PURE__x*/ joined();
export const c = /*__PURE__ text*/ unprefixed();

export const other = "other";
