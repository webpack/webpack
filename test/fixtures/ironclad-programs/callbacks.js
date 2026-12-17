"use strict";

// The HTML tokenizer's callback API: a base class hands tokens to `on*`
// methods, and a subclass forwards each to an optional callback the host gave.

/** @typedef {number} i32 */

/**
 * @typedef {object} ScanCallbacks
 * @property {(input: string, start: i32, end: i32) => i32=} tag a tag, returning where to scan on from
 * @property {(input: string, start: i32, end: i32) => void=} text a run of text
 * @property {(input: string, code: string, start: i32, end?: i32) => void=} problem a problem, its end left out when it is a point
 * @property {(() => boolean)=} isForeign whether tags are foreign here
 * @property {((name: string) => boolean)=} vetoes whether a tag name is vetoed
 * @property {((name: string) => string)=} label a tag's label
 * @property {i32} limit how many tokens to count at most
 * @property {string=} context what the input sits in
 * @property {boolean=} strict whether to report problems
 */

class Scanner {
	constructor() {
		this._source = "";
		this._count = 0;
		this._strict = false;
	}

	/**
	 * @mut this
	 * @param {string} input the input
	 * @param {i32} start where the tag starts
	 * @param {i32} end where it ends
	 * @returns {i32} where to scan on from
	 */
	onTag(input, start, end) {
		return end;
	}

	/**
	 * @mut this
	 * @param {string} input the input
	 * @param {i32} start where the text starts
	 * @param {i32} end where it ends
	 * @returns {void}
	 */
	onText(input, start, end) {}

	/**
	 * @mut this
	 * @param {string} input the input
	 * @param {string} code what is wrong
	 * @param {i32} start where
	 * @returns {void}
	 */
	onProblem(input, code, start) {}

	/**
	 * @mut this
	 * @returns {boolean} whether tags are foreign here
	 */
	isForeign() {
		return false;
	}

	/**
	 * @mut this
	 * @param {string} name a tag name
	 * @returns {boolean} whether it is vetoed
	 */
	vetoes(name) {
		return false;
	}

	/**
	 * @param {string} input the input
	 * @param {i32} pos where to start
	 * @param {string=} context what the input sits in
	 * @returns {i32} what it handed on, weighted
	 */
	scan(input, pos, context) {
		this._source = input;
		let at = pos;
		let vetoed = 0;
		while (at < input.length) {
			const unit = input.charCodeAt(at);
			if (unit === 60) {
				const close = input.indexOf(">", at);
				const end = close === -1 ? input.length : close + 1;
				if (this.vetoes(input.slice(at + 1, end - 1))) vetoed++;
				at = this.onTag(this._source, at, end);
			} else if (unit === 33) {
				if (this._strict) this.onProblem(this._source, "bang", at);
				at++;
			} else {
				const open = input.indexOf("<", at);
				const end = open === -1 ? input.length : open;
				this.onText(this._source, at, end);
				at = end;
			}
			this._count++;
		}
		return (
			this._count +
			vetoed * 100 +
			(this.isForeign() ? 10000 : 0) +
			(context === undefined ? 0 : context.length * 1000)
		);
	}
}

class CallbackScanner extends Scanner {
	/**
	 * @param {ScanCallbacks} callbacks what the host gave
	 */
	constructor(callbacks) {
		super();
		this._callbacks = callbacks;
		this._strict = callbacks.strict === true && callbacks.strict !== undefined;
		/** @type {i32} */
		this._limit = callbacks.limit;
	}

	/**
	 * @mut this
	 * @param {string} input the input
	 * @param {i32} start where the tag starts
	 * @param {i32} end where it ends
	 * @returns {i32} where to scan on from
	 */
	onTag(input, start, end) {
		const callbacks = this._callbacks;
		return callbacks.tag === undefined
			? end
			: callbacks.tag(input, start, end);
	}

	/**
	 * @mut this
	 * @param {string} input the input
	 * @param {i32} start where the text starts
	 * @param {i32} end where it ends
	 * @returns {void}
	 */
	onText(input, start, end) {
		const callbacks = this._callbacks;
		if (callbacks.text !== undefined) callbacks.text(input, start, end);
	}

	/**
	 * @mut this
	 * @param {string} input the input
	 * @param {string} code what is wrong
	 * @param {i32} start where
	 * @returns {void}
	 */
	onProblem(input, code, start) {
		const callbacks = this._callbacks;
		if (callbacks.problem !== undefined) {
			callbacks.problem(input, code, start);
		}
	}

	/**
	 * @mut this
	 * @returns {boolean} whether tags are foreign here
	 */
	isForeign() {
		const callbacks = this._callbacks;
		return callbacks.isForeign !== undefined && callbacks.isForeign();
	}

	/**
	 * @mut this
	 * @param {string} name a tag name
	 * @returns {boolean} whether it is vetoed
	 */
	vetoes(name) {
		const callbacks = this._callbacks;
		return callbacks.vetoes !== undefined && callbacks.vetoes(name);
	}
}

/**
 * @param {string} name a tag name
 * @param {ScanCallbacks} callbacks what to call
 * @returns {string} its label, from the host when it gives one
 */
const label = (name, callbacks) =>
	callbacks.label === undefined ? name : callbacks.label(name);

/**
 * @param {string} input the input
 * @param {ScanCallbacks} callbacks what to call
 * @returns {i32} the limit the host gave, after handing it the whole input as text
 */
const textOnly = (input, callbacks) => {
	new CallbackScanner(callbacks).onText(input, 0, input.length);
	const scanner = new CallbackScanner(callbacks);
	return scanner._limit;
};

/**
 * @param {string} input the input
 * @param {i32} pos where to start
 * @param {ScanCallbacks} callbacks what to call
 * @returns {i32} what the scan gives
 */
const scan = (input, pos = 0, callbacks = {}) =>
	new CallbackScanner(callbacks).scan(input, pos, callbacks.context);

/**
 * @param {string} input the input
 * @param {i32[]=} extra more numbers, perhaps left out
 * @param {ScanCallbacks=} callbacks what to call, perhaps left out
 * @returns {i32} what is there
 */
function measured(input, extra, callbacks) {
	return (
		input.length +
		(extra === undefined ? 0 : extra.length * 10) +
		(callbacks === undefined ? 0 : 100)
	);
}

/**
 * @param {string} input the input
 * @returns {i32} what a call leaving the optional parameters out gives
 */
function short(input) {
	return measured(input) + measured(input, [1, 2]) * 1000;
}

class Keeper {
	/**
	 * @param {ScanCallbacks} callbacks what to call
	 */
	constructor(callbacks) {
		/** @type {ScanCallbacks["text"]} the host's text callback, kept */
		this._text = undefined;
		/** @type {NonNullable<ScanCallbacks["text"]>} the same, called as if there */
		this._always = callbacks.text;
	}
}

/**
 * @param {string} input the input
 * @param {ScanCallbacks} callbacks what to call
 * @returns {i32} how many marks were handed to a kept host callback
 */
const kept = (input, callbacks) => {
	/** @type {Mutable<Keeper>} */
	const keeper = new Keeper(callbacks);
	keeper._text = callbacks.text;
	let count = 0;
	for (let i = 0; i < input.length; i++) {
		if (input.charCodeAt(i) === 33 && keeper._text !== undefined) {
			keeper._text(input, i, i + 1);
			count++;
		}
	}
	keeper._text = callbacks.text;
	keeper._always = callbacks.text;
	// A function value copied from one field to another.
	keeper._text = keeper._always;
	if (input === "always") keeper._always(input, 0, 1);
	keeper._text = undefined;
	return count;
};

module.exports.kept = kept;
module.exports.label = label;
module.exports.short = short;
module.exports.scan = scan;
module.exports.textOnly = textOnly;
