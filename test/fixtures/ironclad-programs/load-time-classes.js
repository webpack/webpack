"use strict";

// Classes made while the module loads, and classes made after: only the first
// live as long as the program, as Rust's `&'static` values do.

class Loaded {}
class Helped {}
class Called {}
class Later {}
class Nested {}

const loaded = new Loaded();

/**
 * @returns {Helped} one made by a helper only the module's loading calls
 */
const helped = () => new Helped();

/**
 * @returns {Called} one made by a helper a function calls too
 */
function called() {
	return new Called();
}

/**
 * @returns {() => Nested} a maker of one, run whenever it is called
 */
const nested = () => () => new Nested();

const made = { helped: helped(), called: called(), nested };

/**
 * @returns {Later} one made at run time, besides a property named as the helper
 */
const later = () => {
	const object = { helped: 1 };
	return object.helped === 1 ? new Later() : new Later();
};

/**
 * @returns {Called} one more, after loading
 */
const again = () => called();

module.exports = { again, later, loaded, made };
