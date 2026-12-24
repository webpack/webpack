// The key of an import attribute is a name or string, never a number.
import data from "./data.json" with { "0": "a", type: "json" };
export * from "./other.json" with { "1": "b", "type": "json" };
console.log(data, { "0": 1, "type": 2 });
