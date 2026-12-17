"use strict";

const { Base, fill } = require("./base");

/** @implements {Shared} */
class Words {
	constructor() {
		this.size = 0;
	}

	/**
	 * @returns {void}
	 */
	grow() {
		this.size++;
	}
}

const Parent = Base;

class Child extends Parent {
	constructor() {
		super();
		/** @type {number[]} */
		this.list = [];
		/** @type {InteriorMutable<number[]>} */
		this.cache = [];
		/** @type {RawPointer<number[]>} */
		this.raw = [];
		/** @type {Words} */
		this.words = new Words();
		/** @type {number} */
		this.cached = 0;
	}

	/**
	 * @returns {void}
	 */
	pushes() {
		this.list.push(1);
	}

	/**
	 * @returns {void}
	 */
	fillsCell() {
		this.cache.push(1);
	}

	/**
	 * @returns {void}
	 */
	fillsRaw() {
		this.raw.push(1);
	}

	/**
	 * @returns {void}
	 */
	growsShared() {
		this.words.grow();
	}

	/**
	 * @returns {void}
	 */
	writesShared() {
		this.words.size = 1;
	}

	/**
	 * @returns {void}
	 */
	lends() {
		fill(this.list);
	}

	/**
	 * @returns {void}
	 */
	bindsMutably() {
		/** @type {MutablyBorrowed<number[]>} */
		const list = this.list;
		list.length = 0;
	}

	/**
	 * @returns {void}
	 */
	callsInherited() {
		this.bump();
	}

	/**
	 * @returns {number} what `read` gives
	 */
	callsReader() {
		return this.read();
	}

	/**
	 * @returns {number} a cache it fills through `&self`
	 */
	get filled() {
		this.cached = 1;
		return this.cached;
	}

	/**
	 * @returns {number} a getter that calls a writing method
	 */
	get bumped() {
		this.bump();
		return 0;
	}

	/**
	 * @returns {number} a read of the getter above
	 */
	readsBumped() {
		return this.bumped;
	}

	/**
	 * @param {number} value what to keep
	 */
	set kept(value) {}

	/**
	 * @returns {void}
	 */
	inArrow() {
		[1].forEach(() => {
			this.cached = 2;
		});
	}

	/**
	 * @returns {void}
	 */
	inFunction() {
		[1].forEach(function () {
			this.cached = 3;
		});
	}

	/**
	 * @returns {void}
	 */
	quiet() {
		this.cached = 4;
	}
}

module.exports = { Child };
