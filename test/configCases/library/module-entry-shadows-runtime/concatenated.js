import { step } from "./step";

export class Promise {
	name() {
		return "own";
	}
}
export const next = (value) => value + step();
export const load = () => import("./lazy");
