/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * The functions of `Math` that no instruction computes, bit for bit as V8's
 * `ieee754.cc`, which is adapted from fdlibm:
 *
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 *
 * `high` is a double's upper word, `size` that word without its sign and `low`
 * its lower word; the other short names are those of the formulas there.
 */

/** @import { f64, i32 } from "../ironclad.d.ts" */

const {
	f64Bits,
	f64FromBits,
	load32,
	load64,
	low32,
	store64
} = require("../memory");
const { SCRATCH } = require("./cells");

const LN2_HIGH = 6.9314718036912381649e-1;
const LN2_LOW = 1.90821492927058770002e-10;
const LN2 = 6.93147180559945286227e-1;
const INVERSE_LN2 = 1.442695040888963387;
// Its type written: without one, an integer this long becomes an `i32`.
/** @type {f64} */
const TWO_54 = 18014398509481984;
/** @type {f64} */
const TWO_24 = 16777216;
const INVERSE_TWO_24 = 5.9604644775390625e-8;
const MOST_EXPONENT = 7.09782712893383973096e2;
const MOST_HYPERBOLIC = 710.4758600739439;

const PI = 3.141592653589793116;
const PI_LOW = 1.2246467991473531772e-16;
const HALF_PI = 1.570796326794896558;
const HALF_PI_LOW = 6.12323399573676603587e-17;
const QUARTER_PI = 7.85398163397448278999e-1;
const QUARTER_PI_LOW = 3.06161699786838301793e-17;

// Half of pi in three parts of 33 bits, and what is left past each one.
const HALF_PI_1 = 1.57079632673412561417;
const HALF_PI_1_TAIL = 6.07710050650619224932e-11;
const HALF_PI_2 = 6.0771005063039659766e-11;
const HALF_PI_2_TAIL = 2.02226624879595063154e-21;
const HALF_PI_3 = 2.0222662487111664558e-21;
const HALF_PI_3_TAIL = 8.47842766036889956997e-32;
// 2/pi, a byte at a time from its first bit.
const TWO_OVER_PI_BYTES =
	"\xA2\xF9\x83nND\x15)\xFC'W\xD1\xF54\xDD\xC0\xDBb\x95\x99<C\x90A\xFEQc\xAB\xDE\xBB\xC5a\xB7$n:BM\xD2\xE0\x06I.\xEA\x09\xD1\x92\x1C\xFE\x1D\xEB\x1C\xB1)\xA7>\xE8\x825\xF5.\xBBD\x84\xE9\x9Cp&\xB4_~A9\x91\xD69\x83S9\xF4\x9C\x84_\x8B\xBD\xF9(;\x1F\xF8\x97\xFF\xDE\x05\x98\x0F\xEF/\x11\x8BZ\x0Am\x1Fm6~\xCF'\xCB\x09\xB7OF?f\x9E_\xEA-u'\xBA\xC7\xEB\xE5\xF1{=\x079\xF7\x8AR\x92\xEAk\xFB_\xB1\x1F\x8D]\x08V\x030F\xFC{k\xAB\xF0\xCF\xBC \x9A\xF46\x1D\xA9\xE3\x91a^\xE6\x1B\x08e\x99\x85_\x14\xA0h@\x8D\xFF\xD8\x80Ms'1\x06\x06\x15V\xCAs\xA8\xC9`\xE2{\xC0\x8Ck";
const TWO_OVER_PI = 6.36619772367581382433e-1;

/**
 * @param {f64} value a number
 * @returns {i32} its upper word
 */
function highWord(value) {
	return low32(f64Bits(value) >> BigInt(32));
}

/**
 * @param {f64} value a number
 * @returns {i32} its lower word
 */
function lowWord(value) {
	return low32(f64Bits(value));
}

/**
 * @param {i32} high an upper word
 * @param {i32} low a lower word
 * @returns {f64} the number of both
 */
function fromWords(high, low) {
	return f64FromBits(
		(BigInt(high) << BigInt(32)) | (BigInt(low) & BigInt(4294967295))
	);
}

/**
 * @param {f64} value a number
 * @returns {f64} it with its lower word zero
 */
function cutLow(value) {
	return f64FromBits((f64Bits(value) >> BigInt(32)) << BigInt(32));
}

/**
 * @param {f64} value a number
 * @param {i32} high its new upper word
 * @returns {f64} it with that word
 */
function withHigh(value, high) {
	return fromWords(high, lowWord(value));
}

/**
 * @param {f64} value a number
 * @param {i32} exponent a power of two
 * @returns {f64} their product, rounded once
 */
function scaleBy(value, exponent) {
	let scaled = value;
	let left = exponent;
	if (left > 1023) {
		scaled *= 8.98846567431158e307;
		left -= 1023;
		if (left > 1023) {
			scaled *= 8.98846567431158e307;
			left -= 1023;
			if (left > 1023) left = 1023;
		}
	} else if (left < -1022) {
		// 2^-969 leaves the bits a subnormal lacks to the last product.
		scaled *= 2.004168360008973e-292;
		left += 969;
		if (left < -1022) {
			scaled *= 2.004168360008973e-292;
			left += 969;
			if (left < -1022) left = -1022;
		}
	}
	return scaled * fromWords((1023 + left) << 20, 0);
}

/**
 * @param {i32} place a slot of the doubles kept between two calls here
 * @returns {f64} the number there
 */
function kept(place) {
	return f64FromBits(load64(load32(SCRATCH) + 64 + place * 8));
}

/**
 * @param {i32} place a slot of the doubles kept between two calls here
 * @param {f64} value the number to keep
 * @returns {void}
 */
function keep(place, value) {
	store64(load32(SCRATCH) + 64 + place * 8, f64Bits(value));
}

// The slots: an angle's rest and its tail, then what `reduceLarge` works on.
const REST = 0;
const TAIL = 1;
const PARTS = 2;
const BITS_AT = 5;
const PRODUCTS = 25;
const SUMS = 45;
const DIGITS = 65;

/**
 * @param {i32} index which 24 bits of 2/pi, from its first
 * @returns {f64} them, as an integer
 */
function twoOverPiAt(index) {
	const at = index * 3;
	return (
		(TWO_OVER_PI_BYTES.charCodeAt(at) << 16) |
		(TWO_OVER_PI_BYTES.charCodeAt(at + 1) << 8) |
		TWO_OVER_PI_BYTES.charCodeAt(at + 2)
	);
}

/**
 * @param {i32} index which part of half of pi, each of 24 bits
 * @returns {f64} it
 */
function halfPiPart(index) {
	if (index === 0) return 1.57079625129699707031;
	if (index === 1) return 7.54978941586159635335e-8;
	if (index === 2) return 5.39030252995776476554e-15;
	if (index === 3) return 3.28200341580791294123e-22;
	if (index === 4) return 1.27065575308067607349e-29;
	if (index === 5) return 1.22933308981111328932e-36;
	if (index === 6) return 2.73370053816464559624e-44;
	return 2.16741683877804819444e-51;
}

/**
 * Multiplies the parts of a large angle with as many bits of 2/pi as they need.
 * @param {i32} exponent the power of two of the first part
 * @param {i32} count how many parts there are
 * @returns {i32} the quadrant, below 8; the rest and its tail are kept
 */
function reduceLarge(exponent, count) {
	const last = count - 1;
	const skipped = exponent < 27 ? 0 : ((exponent - 3) / 24) | 0;
	let power = exponent - 24 * (skipped + 1);
	for (let i = 0; i <= last + 4; i++) {
		const at = skipped - last + i;
		keep(BITS_AT + i, at < 0 ? 0 : twoOverPiAt(at));
	}
	for (let i = 0; i <= 4; i++) keep(PRODUCTS + i, productAt(last, i));
	let used = 4;
	let quadrant = 0;
	let half = 0;
	/** @type {f64} */
	let z = 0;
	for (;;) {
		z = kept(PRODUCTS + used);
		for (let i = 0; i < used; i++) {
			const carried = (INVERSE_TWO_24 * z) | 0;
			keep(DIGITS + i, (z - TWO_24 * carried) | 0);
			z = kept(PRODUCTS + used - i - 1) + carried;
		}
		z = scaleBy(z, power);
		z -= 8 * Math.floor(z * 0.125);
		quadrant = z | 0;
		z -= quadrant;
		half = 0;
		const top = digitAt(used - 1);
		if (power > 0) {
			const above = top >> (24 - power);
			quadrant += above;
			keep(DIGITS + used - 1, top - (above << (24 - power)));
			half = digitAt(used - 1) >> (23 - power);
		} else if (power === 0) {
			half = top >> 23;
		} else if (z >= 0.5) {
			half = 2;
		}
		if (half > 0) {
			quadrant++;
			let carry = 0;
			for (let i = 0; i < used; i++) {
				const digit = digitAt(i);
				if (carry !== 0) {
					keep(DIGITS + i, 0xffffff - digit);
				} else if (digit !== 0) {
					carry = 1;
					keep(DIGITS + i, 0x1000000 - digit);
				}
			}
			if (power === 1) {
				keep(DIGITS + used - 1, digitAt(used - 1) & 0x7fffff);
			} else if (power === 2) {
				keep(DIGITS + used - 1, digitAt(used - 1) & 0x3fffff);
			}
			if (half === 2) {
				z = 1 - z;
				if (carry !== 0) z -= scaleBy(1, power);
			}
		}
		if (z !== 0) break;
		let any = 0;
		for (let i = used - 1; i >= 4; i--) any |= digitAt(i);
		if (any !== 0) break;
		// All the bits found cancel: as many more as there are zeros.
		let more = 1;
		while (more <= 4 && digitAt(4 - more) === 0) more++;
		for (let i = used + 1; i <= used + more; i++) {
			keep(BITS_AT + last + i, twoOverPiAt(skipped + i));
			keep(PRODUCTS + i, productAt(last, i));
		}
		used += more;
	}
	if (z === 0) {
		used--;
		power -= 24;
		while (digitAt(used) === 0) {
			used--;
			power -= 24;
		}
	} else {
		z = scaleBy(z, -power);
		if (z >= TWO_24) {
			const carried = (INVERSE_TWO_24 * z) | 0;
			keep(DIGITS + used, (z - TWO_24 * carried) | 0);
			used++;
			power += 24;
			keep(DIGITS + used, carried);
		} else {
			keep(DIGITS + used, z | 0);
		}
	}
	let scale = scaleBy(1, power);
	for (let i = used; i >= 0; i--) {
		keep(PRODUCTS + i, scale * digitAt(i));
		scale *= INVERSE_TWO_24;
	}
	for (let i = used; i >= 0; i--) {
		/** @type {f64} */
		let sum = 0;
		for (let k = 0; k <= 4 && k <= used - i; k++) {
			sum += halfPiPart(k) * kept(PRODUCTS + i + k);
		}
		keep(SUMS + used - i, sum);
	}
	/** @type {f64} */
	let sum = 0;
	for (let i = used; i >= 0; i--) sum += kept(SUMS + i);
	keep(REST, half === 0 ? sum : -sum);
	sum = kept(SUMS) - sum;
	for (let i = 1; i <= used; i++) sum += kept(SUMS + i);
	keep(TAIL, half === 0 ? sum : -sum);
	return quadrant & 7;
}

/**
 * @param {i32} last the angle's last part
 * @param {i32} index a place in the product
 * @returns {f64} the product's digit there, not yet carried
 */
function productAt(last, index) {
	/** @type {f64} */
	let sum = 0;
	for (let i = 0; i <= last; i++) {
		sum += kept(PARTS + i) * kept(BITS_AT + last + index - i);
	}
	return sum;
}

/**
 * @param {i32} index a place in the product
 * @returns {i32} its 24 bits there
 */
function digitAt(index) {
	return kept(DIGITS + index) | 0;
}

/**
 * Takes the multiples of half of pi off an angle.
 * @param {f64} x a finite number past a quarter of pi
 * @returns {i32} how many, at least its last two bits; the rest and its tail are kept
 */
function reduceAngle(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	const sign = high < 0 ? -1 : 1;
	if (size < 0x4002d97c) {
		const isClose = size === 0x3ff921fb;
		let z = x - sign * HALF_PI_1;
		if (isClose) z -= sign * HALF_PI_2;
		const tail = sign * (isClose ? HALF_PI_2_TAIL : HALF_PI_1_TAIL);
		const rest = z - tail;
		keep(REST, rest);
		keep(TAIL, z - rest - tail);
		return sign;
	}
	if (size <= 0x413921fb) {
		const angle = Math.abs(x);
		const count = (angle * TWO_OVER_PI + 0.5) | 0;
		let r = angle - count * HALF_PI_1;
		let w = count * HALF_PI_1_TAIL;
		let rest = r - w;
		const exponent = size >> 20;
		const isFar = count < 32 && size !== highWord(count * HALF_PI);
		if (!isFar && exponent - exponentOf(rest) > 16) {
			let t = r;
			w = count * HALF_PI_2;
			r = t - w;
			w = count * HALF_PI_2_TAIL - (t - r - w);
			rest = r - w;
			if (exponent - exponentOf(rest) > 49) {
				t = r;
				w = count * HALF_PI_3;
				r = t - w;
				w = count * HALF_PI_3_TAIL - (t - r - w);
				rest = r - w;
			}
		}
		keep(REST, sign * rest);
		keep(TAIL, sign * (r - rest - w));
		return sign * count;
	}
	const exponent = (size >> 20) - 1046;
	let z = fromWords(size - (exponent << 20), lowWord(x));
	for (let i = 0; i < 2; i++) {
		const part = z | 0;
		keep(PARTS + i, part);
		z = (z - part) * TWO_24;
	}
	keep(PARTS + 2, z);
	let count = 3;
	while (kept(PARTS + count - 1) === 0) count--;
	const quadrant = reduceLarge(exponent, count);
	keep(REST, sign * kept(REST));
	keep(TAIL, sign * kept(TAIL));
	return sign * quadrant;
}

/**
 * @param {f64} value a number
 * @returns {i32} its exponent's bits
 */
function exponentOf(value) {
	return (highWord(value) >> 20) & 0x7ff;
}

/**
 * @param {f64} x an angle, a quarter of pi at most
 * @param {f64} y its tail
 * @returns {f64} its cosine
 */
function smallCosine(x, y) {
	const size = highWord(x) & 0x7fffffff;
	if (size < 0x3e400000) return 1;
	const z = x * x;
	const r =
		z *
		(4.16666666666666019037e-2 +
			z *
				(-1.38888888888741095749e-3 +
					z *
						(2.48015872894767294178e-5 +
							z *
								(-2.75573143513906633035e-7 +
									z *
										(2.0875723212981748279e-9 +
											z * -1.13596475577881948265e-11)))));
	if (size < 0x3fd33333) return 1 - (0.5 * z - (z * r - x * y));
	const quarter = size > 0x3fe90000 ? 0.28125 : fromWords(size - 0x200000, 0);
	const half = 0.5 * z - quarter;
	return 1 - quarter - (half - (z * r - x * y));
}

/**
 * @param {f64} x an angle, a quarter of pi at most
 * @param {f64} y its tail
 * @param {boolean} isReduced whether it has one
 * @returns {f64} its sine
 */
function smallSine(x, y, isReduced) {
	if ((highWord(x) & 0x7fffffff) < 0x3e400000) return x;
	const z = x * x;
	const v = z * x;
	const r =
		8.33333333332248946124e-3 +
		z *
			(-1.98412698298579493134e-4 +
				z *
					(2.75573137070700676789e-6 +
						z * (-2.50507602534068634195e-8 + z * 1.58969099521155010221e-10)));
	if (!isReduced) return x + v * (-1.66666666666666324348e-1 + z * r);
	return x - (z * (0.5 * y - v * r) - y - v * -1.66666666666666324348e-1);
}

/**
 * @param {f64} angle an angle, a quarter of pi at most
 * @param {f64} rest its tail
 * @param {boolean} isInverse whether minus the inverse is asked for
 * @returns {f64} its tangent
 */
function smallTangent(angle, rest, isInverse) {
	let x = angle;
	let y = rest;
	const high = highWord(x);
	const size = high & 0x7fffffff;
	if (size < 0x3e300000) {
		if (size === 0 && lowWord(x) === 0 && isInverse) return Infinity;
		return isInverse ? minusInverse(x + y, y - (cutLow(x + y) - x)) : x;
	}
	const isLarge = size >= 0x3fe59428;
	if (isLarge) {
		if (high < 0) {
			x = -x;
			y = -y;
		}
		x = QUARTER_PI - x + (QUARTER_PI_LOW - y);
		y = 0;
	}
	const z = x * x;
	const w = z * z;
	let r =
		1.33333333333201242699e-1 +
		w *
			(2.18694882948595424599e-2 +
				w *
					(3.59207910759131235356e-3 +
						w *
							(5.88041240820264096874e-4 +
								w *
									(7.817944429395570923e-5 + w * -1.85586374855275456654e-5))));
	const v =
		z *
		(5.39682539762260521377e-2 +
			w *
				(8.86323982359930005737e-3 +
					w *
						(1.45620945432529025516e-3 +
							w *
								(2.46463134818469906812e-4 +
									w *
										(7.14072491382608190305e-5 +
											w * 2.59073051863633712884e-5)))));
	const s = z * x;
	r = y + z * (s * (r + v) + y);
	r += 3.33333333333334091986e-1 * s;
	const sum = x + r;
	if (isLarge) {
		/** @type {f64} */
		const one = isInverse ? -1 : 1;
		return (
			(high < 0 ? -1 : 1) * (one - 2 * (x - ((sum * sum) / (sum + one) - r)))
		);
	}
	return isInverse ? minusInverse(sum, r - (cutLow(sum) - x)) : sum;
}

/**
 * @param {f64} w a number
 * @param {f64} v what its upper word lacks of it
 * @returns {f64} minus its inverse, more exact than a division's
 */
function minusInverse(w, v) {
	const a = -1 / w;
	const t = cutLow(a);
	return t + a * (1 + t * cutLow(w) + t * v);
}

/**
 * @param {f64} x an angle
 * @returns {f64} its sine
 */
function sin(x) {
	const size = highWord(x) & 0x7fffffff;
	if (size <= 0x3fe921fb) return smallSine(x, 0, false);
	if (size >= 0x7ff00000) return NaN;
	const quadrant = reduceAngle(x) & 3;
	const rest = kept(REST);
	const tail = kept(TAIL);
	const part =
		(quadrant & 1) === 0
			? smallSine(rest, tail, true)
			: smallCosine(rest, tail);
	return quadrant < 2 ? part : -part;
}

/**
 * @param {f64} x an angle
 * @returns {f64} its cosine
 */
function cos(x) {
	const size = highWord(x) & 0x7fffffff;
	if (size <= 0x3fe921fb) return smallCosine(x, 0);
	if (size >= 0x7ff00000) return NaN;
	const quadrant = reduceAngle(x) & 3;
	const rest = kept(REST);
	const tail = kept(TAIL);
	const part =
		(quadrant & 1) === 0
			? smallCosine(rest, tail)
			: smallSine(rest, tail, true);
	return quadrant === 0 || quadrant === 3 ? part : -part;
}

/**
 * @param {f64} x an angle
 * @returns {f64} its tangent
 */
function tan(x) {
	const size = highWord(x) & 0x7fffffff;
	if (size <= 0x3fe921fb) return smallTangent(x, 0, false);
	if (size >= 0x7ff00000) return NaN;
	const quadrant = reduceAngle(x);
	return smallTangent(kept(REST), kept(TAIL), (quadrant & 1) !== 0);
}

/**
 * @param {f64} z the square of a sine, a quarter at most
 * @returns {f64} what the arc sine's series takes of it
 */
function arcSeries(z) {
	const p =
		z *
		(1.66666666666666657415e-1 +
			z *
				(-3.25565818622400915405e-1 +
					z *
						(2.01212532134862925881e-1 +
							z *
								(-4.00555345006794114027e-2 +
									z *
										(7.91534994289814532176e-4 +
											z * 3.4793310759602116757e-5)))));
	const q =
		1 +
		z *
			(-2.40339491173441421878 +
				z *
					(2.02094576023350569471 +
						z * (-6.8828397160545329303e-1 + z * 7.70381505559019352791e-2)));
	return p / q;
}

/**
 * @param {f64} x a sine
 * @returns {f64} its angle
 */
function asin(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	const magnitude = Math.abs(x);
	if (!(magnitude < 1)) {
		return magnitude === 1 ? x * HALF_PI + x * HALF_PI_LOW : NaN;
	}
	if (size < 0x3fe00000) {
		return size < 0x3e400000 ? x : x + x * arcSeries(x * x);
	}
	const t = (1 - magnitude) * 0.5;
	const s = Math.sqrt(t);
	const r = arcSeries(t);
	/** @type {f64} */
	let angle = 0;
	if (size >= 0x3fef3333) {
		angle = HALF_PI - (2 * (s + s * r) - HALF_PI_LOW);
	} else {
		const w = cutLow(s);
		const c = (t - w * w) / (s + w);
		const p = 2 * s * r - (HALF_PI_LOW - 2 * c);
		const q = QUARTER_PI - 2 * w;
		angle = QUARTER_PI - (p - q);
	}
	return high > 0 ? angle : -angle;
}

/**
 * @param {f64} x a cosine
 * @returns {f64} its angle
 */
function acos(x) {
	const size = highWord(x) & 0x7fffffff;
	const magnitude = Math.abs(x);
	if (!(magnitude < 1)) {
		return x === 1 ? 0 : x === -1 ? PI + 2 * HALF_PI_LOW : NaN;
	}
	if (size < 0x3fe00000) {
		if (size <= 0x3c600000) return HALF_PI + HALF_PI_LOW;
		return HALF_PI - (x - (HALF_PI_LOW - x * arcSeries(x * x)));
	}
	const z = (1 - magnitude) * 0.5;
	const s = Math.sqrt(z);
	const r = arcSeries(z);
	if (x < 0) return PI - 2 * (s + (r * s - HALF_PI_LOW));
	const w = cutLow(s);
	return 2 * (w + (r * s + (z - w * w) / (s + w)));
}

/**
 * @param {f64} value a tangent
 * @returns {f64} its angle
 */
function atan(value) {
	const high = highWord(value);
	const size = high & 0x7fffffff;
	if (value !== value) return NaN;
	if (size >= 0x44100000) {
		return high > 0 ? HALF_PI + HALF_PI_LOW : -HALF_PI - HALF_PI_LOW;
	}
	let x = value;
	/** @type {f64} */
	let angle = 0;
	/** @type {f64} */
	let rest = 0;
	const isSmall = size < 0x3fdc0000;
	if (isSmall) {
		if (size < 0x3e400000) return x;
	} else {
		x = Math.abs(x);
		if (size < 0x3fe60000) {
			angle = 4.63647609000806093515e-1;
			rest = 2.26987774529616870924e-17;
			x = (2 * x - 1) / (2 + x);
		} else if (size < 0x3ff30000) {
			angle = QUARTER_PI;
			rest = QUARTER_PI_LOW;
			x = (x - 1) / (x + 1);
		} else if (size < 0x40038000) {
			angle = 9.82793723247329054082e-1;
			rest = 1.39033110312309984516e-17;
			x = (x - 1.5) / (1 + 1.5 * x);
		} else {
			angle = HALF_PI;
			rest = HALF_PI_LOW;
			x = -1 / x;
		}
	}
	const z = x * x;
	const w = z * z;
	const even =
		z *
		(3.33333333333329318027e-1 +
			w *
				(1.42857142725034663711e-1 +
					w *
						(9.09088713343650656196e-2 +
							w *
								(6.66107313738753120669e-2 +
									w *
										(4.97687799461593236017e-2 +
											w * 1.62858201153657823623e-2)))));
	const odd =
		w *
		(-1.99999999998764832476e-1 +
			w *
				(-1.1111110405462355788e-1 +
					w *
						(-7.69187620504482999495e-2 +
							w *
								(-5.83357013379057348645e-2 + w * -3.6531572744216915527e-2))));
	if (isSmall) return x - x * (even + odd);
	const found = angle - (x * (even + odd) - rest - x);
	return high < 0 ? -found : found;
}

/**
 * @param {f64} y a point's height
 * @param {f64} x its distance along the axis
 * @returns {f64} the angle between it and the axis
 */
function atan2(y, x) {
	if (x !== x || y !== y) return NaN;
	if (x === 1) return atan(y);
	const highX = highWord(x);
	const highY = highWord(y);
	/** @type {f64} */
	const sign = highY < 0 ? -1 : 1;
	if (y === 0) return highX < 0 ? sign * PI : y;
	if (x === 0) return sign * HALF_PI;
	const sizeX = highX & 0x7fffffff;
	const sizeY = highY & 0x7fffffff;
	if (sizeX === 0x7ff00000) {
		if (sizeY === 0x7ff00000) {
			return sign * (highX < 0 ? 3 * QUARTER_PI : QUARTER_PI);
		}
		return highX < 0 ? sign * PI : sign * 0;
	}
	if (sizeY === 0x7ff00000) return sign * HALF_PI;
	const exponent = (sizeY - sizeX) >> 20;
	/** @type {f64} */
	let angle = 0;
	if (exponent > 60) return sign * (HALF_PI + 0.5 * PI_LOW);
	if (highX >= 0 || exponent >= -60) angle = atan(Math.abs(y / x));
	if (highX >= 0) return sign * angle;
	return sign < 0 ? angle - PI_LOW - PI : PI - (angle - PI_LOW);
}

/**
 * @param {i32} exponent an exponent, -1022 to 1023
 * @returns {f64} that power of two
 */
function powerOfTwo(exponent) {
	return fromWords((1023 + exponent) << 20, 0);
}

/**
 * @param {f64} x a number
 * @returns {f64} e to that power
 */
function exp(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	const isNegative = high < 0;
	if (x !== x) return NaN;
	if (x > MOST_EXPONENT) return Infinity;
	if (x < -7.4513321910194110842e2) return 0;
	let rest = x;
	/** @type {f64} */
	let hi = 0;
	/** @type {f64} */
	let lo = 0;
	let k = 0;
	if (size > 0x3fd62e42) {
		if (size < 0x3ff0a2b2) {
			if (x === 1) return Math.E;
			k = isNegative ? -1 : 1;
		} else {
			k = (INVERSE_LN2 * x + (isNegative ? -0.5 : 0.5)) | 0;
		}
		hi = x - k * LN2_HIGH;
		lo = k * LN2_LOW;
		rest = hi - lo;
	} else if (size < 0x3e300000) {
		return 1 + x;
	}
	const t = rest * rest;
	const c =
		rest -
		t *
			(1.66666666666666019037e-1 +
				t *
					(-2.77777777770155933842e-3 +
						t *
							(6.61375632143793436117e-5 +
								t *
									(-1.6533902205465251539e-6 +
										t * 4.13813679705723846039e-8))));
	if (k === 0) return 1 - ((rest * c) / (c - 2) - rest);
	const y = 1 - (lo - (rest * c) / (2 - c) - hi);
	if (k === 1024) return y * 2 * 8.98846567431158e307;
	if (k >= -1021) return y * powerOfTwo(k);
	return y * powerOfTwo(k + 1000) * 9.3326361850321887899e-302;
}

/**
 * @param {f64} x a number
 * @returns {f64} e to that power, less one, exact near zero
 */
function expm1(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	const isNegative = high < 0;
	if (x !== x) return NaN;
	if (x > MOST_EXPONENT) return Infinity;
	if (size >= 0x4043687a && isNegative) return -1;
	let rest = x;
	/** @type {f64} */
	let c = 0;
	let k = 0;
	if (size > 0x3fd62e42) {
		if (size < 0x3ff0a2b2) {
			k = isNegative ? -1 : 1;
		} else {
			k = (INVERSE_LN2 * x + (isNegative ? -0.5 : 0.5)) | 0;
		}
		const hi = x - k * LN2_HIGH;
		const lo = k * LN2_LOW;
		rest = hi - lo;
		c = hi - rest - lo;
	} else if (size < 0x3c900000) {
		return x;
	}
	const half = 0.5 * rest;
	const square = rest * half;
	const r =
		1 +
		square *
			(-3.33333333333331316428e-2 +
				square *
					(1.58730158725481460165e-3 +
						square *
							(-7.93650757867487942473e-5 +
								square *
									(4.00821782732936239552e-6 +
										square * -2.01099218183624371326e-7))));
	let t = 3 - r * half;
	let e = square * ((r - t) / (6 - rest * t));
	if (k === 0) return rest - (rest * e - square);
	e = rest * (e - c) - c;
	e -= square;
	if (k === -1) return 0.5 * (rest - e) - 0.5;
	if (k === 1) {
		return rest < -0.25 ? -2 * (e - (rest + 0.5)) : 1 + 2 * (rest - e);
	}
	if (k <= -2 || k > 56) {
		const y = 1 - (e - rest);
		return (k === 1024 ? y * 2 * 8.98846567431158e307 : y * powerOfTwo(k)) - 1;
	}
	if (k < 20) {
		t = fromWords(0x3ff00000 - (0x200000 >> k), 0);
		return (t - (e - rest)) * powerOfTwo(k);
	}
	t = powerOfTwo(-k);
	return (rest - (e + t) + 1) * powerOfTwo(k);
}

/**
 * @param {f64} f a number of `[sqrt(2)/2 - 1, sqrt(2) - 1]`
 * @returns {f64} what the logarithm's series takes of it
 */
function logarithmSeries(f) {
	const s = f / (2 + f);
	const z = s * s;
	const w = z * z;
	const even =
		w *
		(3.999999999940941908e-1 +
			w * (2.222219843214978396e-1 + w * 1.531383769920937332e-1));
	const odd =
		z *
		(6.66666666666673513e-1 +
			w *
				(2.857142874366239149e-1 +
					w * (1.818357216161805012e-1 + w * 1.479819860511658591e-1)));
	return odd + even;
}

/**
 * @param {f64} value a number
 * @returns {f64} its natural logarithm
 */
function log(value) {
	let x = value;
	let high = highWord(x);
	let k = 0;
	if (x === 0) return -Infinity;
	if (!(x > 0)) return NaN;
	if (high < 0x100000) {
		k = -54;
		x *= TWO_54;
		high = highWord(x);
	}
	if (high >= 0x7ff00000) return x;
	k += (high >> 20) - 1023;
	high &= 0xfffff;
	const above = (high + 0x95f64) & 0x100000;
	x = withHigh(x, high | (above ^ 0x3ff00000));
	k += above >> 20;
	const f = x - 1;
	if ((0xfffff & (2 + high)) < 3) {
		if (f === 0) return k === 0 ? 0 : k * LN2_HIGH + k * LN2_LOW;
		const r = f * f * (0.5 - 0.33333333333333333 * f);
		return k === 0 ? f - r : k * LN2_HIGH - (r - k * LN2_LOW - f);
	}
	const s = f / (2 + f);
	const r = logarithmSeries(f);
	if (((high - 0x6147a) | (0x6b851 - high)) > 0) {
		const half = 0.5 * f * f;
		return k === 0
			? f - (half - s * (half + r))
			: k * LN2_HIGH - (half - (s * (half + r) + k * LN2_LOW) - f);
	}
	return k === 0
		? f - s * (f - r)
		: k * LN2_HIGH - (s * (f - r) - k * LN2_LOW - f);
}

/**
 * @param {f64} x a number
 * @returns {f64} the natural logarithm of one more than it, exact near zero
 */
function log1p(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	if (x === -1) return -Infinity;
	if (!(x > -1)) return NaN;
	if (high >= 0x7ff00000) return x;
	if (size < 0x3e200000) return size < 0x3c900000 ? x : x - x * x * 0.5;
	let k = 1;
	let f = x;
	let fraction = 1;
	/** @type {f64} */
	let c = 0;
	// The second bound is the upper word 0xbfd2bec4, of a negative number.
	if (high < 0x3fda827a && (high > 0 || size <= 0x3fd2bec4)) {
		k = 0;
	} else {
		let u = x;
		if (high < 0x43400000) {
			u = 1 + x;
			k = (highWord(u) >> 20) - 1023;
			c = k > 0 ? 1 - (u - x) : x - (u - 1);
			c /= u;
		} else {
			k = (high >> 20) - 1023;
		}
		fraction = highWord(u) & 0xfffff;
		if (fraction < 0x6a09e) {
			u = withHigh(u, fraction | 0x3ff00000);
		} else {
			k++;
			u = withHigh(u, fraction | 0x3fe00000);
			fraction = (0x100000 - fraction) >> 2;
		}
		f = u - 1;
	}
	const half = 0.5 * f * f;
	if (fraction === 0) {
		if (f === 0) return k === 0 ? 0 : k * LN2_HIGH + (c + k * LN2_LOW);
		const r = half * (1 - 0.66666666666666666 * f);
		return k === 0 ? f - r : k * LN2_HIGH - (r - (k * LN2_LOW + c) - f);
	}
	const s = f / (2 + f);
	const z = s * s;
	const r =
		z *
		(6.66666666666673513e-1 +
			z *
				(3.999999999940941908e-1 +
					z *
						(2.857142874366239149e-1 +
							z *
								(2.222219843214978396e-1 +
									z *
										(1.818357216161805012e-1 +
											z *
												(1.531383769920937332e-1 +
													z * 1.479819860511658591e-1))))));
	return k === 0
		? f - (half - s * (half + r))
		: k * LN2_HIGH - (half - (s * (half + r) + (k * LN2_LOW + c)) - f);
}

/**
 * @param {f64} value a number
 * @returns {f64} its logarithm in base two
 */
function log2(value) {
	let x = value;
	let high = highWord(x);
	let k = 0;
	if (x === 0) return -Infinity;
	if (!(x > 0)) return NaN;
	if (high < 0x100000) {
		k = -54;
		x *= TWO_54;
		high = highWord(x);
	}
	if (high >= 0x7ff00000) return x;
	if (x === 1) return k;
	k += (high >> 20) - 1023;
	high &= 0xfffff;
	const above = (high + 0x95f64) & 0x100000;
	x = withHigh(x, high | (above ^ 0x3ff00000));
	k += above >> 20;
	const f = x - 1;
	const half = 0.5 * f * f;
	const r = (f / (2 + f)) * (half + logarithmSeries(f));
	const hi = cutLow(f - half);
	const lo = f - hi - half + r;
	const first = hi * 1.44269504072144627571;
	const sum = k + first;
	return (
		(lo + hi) * 1.67517131648865118353e-10 +
		lo * 1.44269504072144627571 +
		(k - sum + first) +
		sum
	);
}

/**
 * @param {f64} value a number
 * @returns {f64} its logarithm in base ten
 */
function log10(value) {
	let x = value;
	let high = highWord(x);
	let k = 0;
	if (x === 0) return -Infinity;
	if (!(x > 0)) return NaN;
	if (high < 0x100000) {
		k = -54;
		x *= TWO_54;
		high = highWord(x);
	}
	if (high >= 0x7ff00000) return x;
	if (x === 1) return 0;
	k += (high >> 20) - 1023;
	const isNegative = k < 0 ? 1 : 0;
	x = withHigh(x, (high & 0xfffff) | ((0x3ff - isNegative) << 20));
	const y = k + isNegative;
	return (
		y * 3.69423907715893078616e-13 +
		4.34294481903251816668e-1 * log(x) +
		y * 3.01029995663611771306e-1
	);
}

/**
 * @param {f64} x a number
 * @returns {f64} its cube root
 */
function cbrt(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	const sign = high - size;
	if (x !== x || size >= 0x7ff00000 || x === 0) return x;
	/** @type {f64} */
	let t = 0;
	if (size < 0x100000) {
		const scaled = highWord(x * TWO_54) & 0x7fffffff;
		t = fromWords(sign | (((scaled / 3) | 0) + 696219795), 0);
	} else {
		t = fromWords(sign | (((size / 3) | 0) + 715094163), 0);
	}
	let r = t * t * (t / x);
	t *=
		1.87595182427177009643 +
		r * (-1.88497979543377169875 + r * 1.62142972010535446614) +
		r * r * r * (-0.758397934778766047437 + r * 0.145996192886612446982);
	t = f64FromBits(
		((f64Bits(t) + BigInt(2147483648)) >> BigInt(30)) << BigInt(30)
	);
	r = x / (t * t);
	return t + t * ((r - t) / (t + t + r));
}

/**
 * @param {f64} x a number
 * @returns {f64} its hyperbolic sine
 */
function sinh(x) {
	const half = x < 0 ? -0.5 : 0.5;
	const magnitude = Math.abs(x);
	if (magnitude < 22) {
		if (magnitude < 3.725290298461914e-9) return x;
		const t = expm1(magnitude);
		return magnitude < 1
			? half * (2 * t - (t * t) / (t + 1))
			: half * (t + t / (t + 1));
	}
	if (magnitude < 709.7822265625) return half * exp(magnitude);
	if (magnitude <= MOST_HYPERBOLIC) {
		const w = exp(0.5 * magnitude);
		return half * w * w;
	}
	return x * 1e307;
}

/**
 * @param {f64} x a number
 * @returns {f64} its hyperbolic cosine
 */
function cosh(x) {
	const size = highWord(x) & 0x7fffffff;
	const magnitude = Math.abs(x);
	if (size < 0x3fd62e43) {
		const t = expm1(magnitude);
		const w = 1 + t;
		return size < 0x3c800000 ? w : 1 + (t * t) / (w + w);
	}
	if (size < 0x40360000) {
		const t = exp(magnitude);
		return 0.5 * t + 0.5 / t;
	}
	if (size < 0x40862e42) return 0.5 * exp(magnitude);
	if (magnitude <= MOST_HYPERBOLIC) {
		const w = exp(0.5 * magnitude);
		return 0.5 * w * w;
	}
	return magnitude * Infinity;
}

/**
 * @param {f64} x a number
 * @returns {f64} its hyperbolic tangent
 */
function tanh(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	if (x !== x) return NaN;
	const magnitude = Math.abs(x);
	if (size < 0x3e300000) return x;
	/** @type {f64} */
	let z = 1;
	if (size >= 0x40360000) {
		z = 1;
	} else if (size >= 0x3ff00000) {
		const t = expm1(2 * magnitude);
		z = 1 - 2 / (t + 2);
	} else {
		const t = expm1(-2 * magnitude);
		z = -t / (t + 2);
	}
	return high < 0 ? -z : z;
}

/**
 * @param {f64} x a number
 * @returns {f64} the number whose hyperbolic sine it is
 */
function asinh(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	if (size >= 0x7ff00000 || size < 0x3e300000) return x;
	const magnitude = Math.abs(x);
	/** @type {f64} */
	let w = 0;
	if (size > 0x41b00000) {
		w = log(magnitude) + LN2;
	} else if (size > 0x40000000) {
		w = log(2 * magnitude + 1 / (Math.sqrt(x * x + 1) + magnitude));
	} else {
		const t = x * x;
		w = log1p(magnitude + t / (1 + Math.sqrt(1 + t)));
	}
	return high > 0 ? w : -w;
}

/**
 * @param {f64} x a number
 * @returns {f64} the number whose hyperbolic cosine it is
 */
function acosh(x) {
	const high = highWord(x);
	if (!(x >= 1)) return NaN;
	if (high >= 0x41b00000) return high >= 0x7ff00000 ? x : log(x) + LN2;
	if (x === 1) return 0;
	if (high > 0x40000000) {
		return log(2 * x - 1 / (x + Math.sqrt(x * x - 1)));
	}
	const t = x - 1;
	return log1p(t + Math.sqrt(2 * t + t * t));
}

/**
 * @param {f64} x a number
 * @returns {f64} the number whose hyperbolic tangent it is
 */
function atanh(x) {
	const high = highWord(x);
	const size = high & 0x7fffffff;
	const magnitude = Math.abs(x);
	if (!(magnitude <= 1)) return NaN;
	if (magnitude === 1) return x * Infinity;
	if (size < 0x3e300000) return x;
	const twice = magnitude + magnitude;
	const t =
		0.5 *
		log1p(
			size < 0x3fe00000
				? twice + (twice * magnitude) / (1 - magnitude)
				: twice / (1 - magnitude)
		);
	return high >= 0 ? t : -t;
}

/**
 * @param {f64} y a number
 * @returns {i32} `1` for an odd integer, `2` for an even one, else `0`
 */
function parityOf(y) {
	const magnitude = Math.abs(y);
	if (magnitude >= 9007199254740992) return 2;
	if (Math.floor(magnitude) !== magnitude) return 0;
	const half = magnitude * 0.5;
	return Math.floor(half) === half ? 2 : 1;
}

/**
 * @param {f64} x the base
 * @param {f64} y the exponent
 * @returns {f64} the power, as `**` gives it: `NaN` for one to an infinity
 */
function pow(x, y) {
	if (y === 0) return 1;
	if (x !== x || y !== y) return NaN;
	const highX = highWord(x);
	const highY = highWord(y);
	const sizeY = highY & 0x7fffffff;
	let magnitude = Math.abs(x);
	const parity = highX < 0 ? parityOf(y) : 0;
	if (sizeY === 0x7ff00000) {
		if (magnitude === 1) return NaN;
		return magnitude > 1 === highY >= 0 ? Infinity : 0;
	}
	if (y === 1) return x;
	if (y === -1) return 1 / x;
	if (y === 2) return x * x;
	if (y === 0.5 && highX >= 0) return Math.sqrt(x);
	let size = highX & 0x7fffffff;
	if (x === 0 || size === 0x7ff00000 || magnitude === 1) {
		const z = highY < 0 ? 1 / magnitude : magnitude;
		if (highX >= 0) return z;
		if (magnitude === 1 && parity === 0) return NaN;
		return parity === 1 ? -z : z;
	}
	if (highX < 0 && parity === 0) return NaN;
	/** @type {f64} */
	const sign = parity === 1 ? -1 : 1;
	// The logarithm of the base, in two parts.
	/** @type {f64} */
	let first = 0;
	/** @type {f64} */
	let second = 0;
	if (sizeY > 0x41e00000) {
		if (size < 0x3fefffff || (sizeY > 0x43f00000 && size <= 0x3fefffff)) {
			return highY < 0 ? sign * Infinity : sign * 0;
		}
		if (size > 0x3ff00000 || (sizeY > 0x43f00000 && size >= 0x3ff00000)) {
			return highY > 0 ? sign * Infinity : sign * 0;
		}
		const t = magnitude - 1;
		const w = t * t * (0.5 - t * (0.3333333333333333333333 - t * 0.25));
		const u = 1.44269502162933349609 * t;
		const v = t * 1.92596299112661746887e-8 - w * INVERSE_LN2;
		first = cutLow(u + v);
		second = v - (first - u);
	} else {
		let n = 0;
		if (size < 0x100000) {
			magnitude *= 9007199254740992;
			n = -53;
			size = highWord(magnitude);
		}
		n += (size >> 20) - 0x3ff;
		const fraction = size & 0xfffff;
		size = fraction | 0x3ff00000;
		const isUpper = fraction > 0x3988e && fraction < 0xbb67a;
		if (fraction >= 0xbb67a) {
			n++;
			size -= 0x100000;
		}
		magnitude = withHigh(magnitude, size);
		const near = isUpper ? 1.5 : 1;
		const u = magnitude - near;
		const v = 1 / (magnitude + near);
		const s = u * v;
		const head = cutLow(s);
		let hi = fromWords(
			((size >> 1) | 0x20000000) + 0x80000 + (isUpper ? 0x40000 : 0),
			0
		);
		let lo = magnitude - (hi - near);
		const tail = v * (u - head * hi - head * lo);
		let square = s * s;
		let r =
			square *
			square *
			(5.99999999999994648725e-1 +
				square *
					(4.28571428578550184252e-1 +
						square *
							(3.33333329818377432918e-1 +
								square *
									(2.72728123808534006489e-1 +
										square *
											(2.30660745775561754067e-1 +
												square * 2.06975017800338417784e-1)))));
		r += tail * (head + s);
		square = head * head;
		hi = cutLow(3 + square + r);
		lo = r - (hi - 3 - square);
		const product = head * hi;
		const rest = tail * hi + lo * s;
		const high = cutLow(product + rest);
		const low = rest - (high - product);
		const z = 9.61796700954437255859e-1 * high;
		const zLow =
			-7.02846165095275826516e-9 * high +
			low * 9.61796693925975554329e-1 +
			(isUpper ? 1.35003920212974897128e-8 : 0);
		const offset = isUpper ? 5.84962487220764160156e-1 : 0;
		first = cutLow(z + zLow + offset + n);
		second = zLow - (first - n - offset - z);
	}
	const upper = cutLow(y);
	const low = (y - upper) * first + y * second;
	let high = upper * first;
	let z = low + high;
	const top = highWord(z);
	if (top >= 0x40900000) {
		if (z !== 1024 || low + 8.0085662595372944372e-17 > z - high) {
			return sign * Infinity;
		}
	} else if (
		(top & 0x7fffffff) >= 0x4090cc00 &&
		(z !== -1075 || low <= z - high)
	) {
		return sign * 0;
	}
	// Two to `z`: its integer apart.
	let n = 0;
	if ((top & 0x7fffffff) > 0x3fe00000) {
		let k = ((top & 0x7fffffff) >> 20) - 0x3ff;
		n = top + (0x100000 >> (k + 1));
		k = ((n & 0x7fffffff) >> 20) - 0x3ff;
		const integer = fromWords(n & ~(0xfffff >> k), 0);
		n = ((n & 0xfffff) | 0x100000) >> (20 - k);
		if (top < 0) n = -n;
		high -= integer;
	}
	let t = cutLow(low + high);
	const u = t * 6.93147182464599609375e-1;
	const v = (low - (t - high)) * LN2 + t * -1.90465429995776804525e-9;
	z = u + v;
	const w = v - (z - u);
	t = z * z;
	const c =
		z -
		t *
			(1.66666666666666019037e-1 +
				t *
					(-2.77777777770155933842e-3 +
						t *
							(6.61375632143793436117e-5 +
								t *
									(-1.6533902205465251539e-6 +
										t * 4.13813679705723846039e-8))));
	// V8 divides by the correction too, where fdlibm subtracts it after.
	const r = (z * c) / (c - 2 - (w + z * w));
	z = 1 - (r - z);
	return sign * scaleBy(z, n);
}

/**
 * @param {f64} x a number
 * @returns {f64} the closest integer not above it
 */
function floor(x) {
	return Math.floor(x);
}

/**
 * @param {f64} x a number
 * @returns {f64} the closest integer not below it
 */
function ceil(x) {
	return Math.ceil(x);
}

/**
 * @param {f64} x a number
 * @returns {f64} it without its fraction
 */
function trunc(x) {
	return Math.trunc(x);
}

/**
 * @param {f64} x a number
 * @returns {f64} the closest integer, the greater of two as close
 */
function round(x) {
	const above = Math.ceil(x);
	return above - 0.5 > x ? above - 1 : above;
}

/**
 * @param {f64} x a number
 * @returns {f64} its square root
 */
function sqrt(x) {
	return Math.sqrt(x);
}

/**
 * @param {f64} x a number
 * @returns {f64} the closest one of 32 bits
 */
function fround(x) {
	return Math.fround(x);
}

/**
 * @param {f64} x a number
 * @returns {f64} the closest one of 16 bits, a tie going to the even one
 */
function f16round(x) {
	const magnitude = Math.abs(x);
	const sign = f64Bits(x) < BigInt(0) ? -1 : 1;
	if (magnitude !== magnitude || magnitude === 0) return x;
	if (magnitude >= 65520) return sign * Infinity;
	const exponent = exponentOf(magnitude) - 1023;
	const unit = powerOfTwo((exponent < -14 ? -14 : exponent) - 10);
	const whole = Math.floor(magnitude / unit);
	const rest = magnitude / unit - whole;
	const half = whole * 0.5;
	const isUp = rest > 0.5 || (rest === 0.5 && Math.floor(half) !== half);
	return sign * unit * (isUp ? whole + 1 : whole);
}

/**
 * @param {f64} x an integer that 32 bits hold
 * @returns {f64} how many of its highest bits are zero
 */
function clz32(x) {
	return Math.clz32(x | 0);
}

/**
 * @param {f64} x an integer that 32 bits hold
 * @param {f64} y another
 * @returns {f64} the low 32 bits of their product
 */
function imul(x, y) {
	return Math.imul(x | 0, y | 0);
}

/**
 * The power of two a number is an integer times, but for a subnormal one.
 * @param {f64} x a finite number
 * @returns {f64} its exponent
 */
function lastPlaceOf(x) {
	const exponent = exponentOf(x);
	return exponent === 0 ? -1074 : exponent - 1075;
}

module.exports = {
	acos,
	acosh,
	asin,
	asinh,
	atan2,
	atan,
	atanh,
	cbrt,
	ceil,
	clz32,
	cos,
	cosh,
	exp,
	expm1,
	f16round,
	floor,
	fround,
	imul,
	lastPlaceOf,
	log10,
	log1p,
	log2,
	log,
	pow,
	round,
	scaleBy,
	sin,
	sinh,
	sqrt,
	tan,
	tanh,
	trunc
};
