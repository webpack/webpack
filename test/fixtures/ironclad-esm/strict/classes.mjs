/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

export default class {
	/**
	 * @param {i32} n what it holds
	 */
	constructor(n) {
		this.n = n;
	}

	/**
	 * @returns {i32} twice that
	 */
	twice() {
		return this.n * 2;
	}
}

class Inner {
	/**
	 * @param {i32} n what it holds
	 */
	constructor(n) {
		this.n = n;
	}
}

export { Inner as Outer };
