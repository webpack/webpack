import counter, { value } from "./counter.js";
import data from "./data.json" with { type: "json" };

export let total = 0;
export const count = () => {
	total++;
	return [typeof counter.add, typeof value, data === undefined];
};
export default class Named {
	static label = "named";
}
