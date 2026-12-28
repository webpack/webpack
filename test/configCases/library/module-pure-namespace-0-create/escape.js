import * as ns from "./enums";
import { ENUM_A } from "./enums";

// A static read lets the names be mangled; the escaping namespace then needs
// a decoupled object keyed by the original names
export const direct = ENUM_A;
export const getEnums = () => ns;
