import type { i32 } from "../../../../tooling/ironclad/ironclad";

class Inner {
	n: i32;

	constructor(n: i32) {
		this.n = n;
	}
}

export { Inner as Outer };

export default class {
	n: i32;

	constructor(n: i32) {
		this.n = n;
	}
}
