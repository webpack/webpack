import { step } from "./step";

export class Promise {}
export let count = 0;
export const increment = () => {
	count += step();
};
export const load = () => import("./lazy");
