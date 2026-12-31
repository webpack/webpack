/** Compiled with `keepSource`: a function reads as Node.js runs it, without types. */
class List {
	items: number[] = [];
	size(): number {
		return this.items.length;
	}
}
export const sources = () => [
	((a: number, b?: string): number => a).toString().replace(/\s+/g, " "),
	List.prototype.size.toString().replace(/\s+/g, " ")
];
