import data from "./data.json" assert { type: "json" };
import fresh from "./fresh.json" with { type: "json" };
export * from "./more.json" assert { type: "json" };
export { name } from "./named.json" assert { type: "json" };
console.log(data, fresh);
