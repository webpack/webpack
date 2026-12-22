import b from "./wrapper";
import outerA from "./outer-wrapper";

export default b === "b" && outerA === "a" ? 9 : -1;
