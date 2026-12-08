import * as ns from "./enums";
import { enumsNs } from "./reexport";

// The whole namespace object escapes via a function return, so it can't be
// statically tracked by the consumer.
export const getEnums = () => ns;
export const getReexportedEnums = () => enumsNs;
