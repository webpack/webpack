import * as first from "./first";
import { value } from "./leaf";

global.concatenated = value + Object.keys(first).length;
