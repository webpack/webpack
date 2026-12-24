export class Promise {
	name() {
		return "own";
	}
}
export let count = 0;
export const increment = () => {
	count++;
};
export const load = () => import("./lazy");
