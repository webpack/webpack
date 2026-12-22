"use strict";
const events = [];
function power(base, exponent) {
    exponent = exponent == null ? 1 : Math.pow(base, exponent);
    return exponent;
}
const value = {
    factor: 3,
    valueOf() { events.push("exponent:" + this.factor); return this.factor; }
};
const base = {
    valueOf() { events.push("base"); value.factor = 4; return 2; }
};
console.log(power(base, value), events.join(","));
for (const pair of [[2n, 3], [2, 3n], [Symbol("base"), 3], [2, Symbol("exponent")]]) {
    try { console.log(power(pair[0], pair[1])); }
    catch (error) { console.log(error.name); }
}
function captured(exponent) {
    const base = { valueOf() { exponent = 4; return 2; } };
    return Math.pow(base, exponent);
}
console.log(captured(3));
let liveExponent = 3;
const mutableBase = { valueOf() { liveExponent = 4; return 2; } };
console.log(Math.pow(mutableBase, liveExponent), liveExponent);
const tdzBase = { valueOf() { events.push("WRONG: early conversion"); return 2; } };
function early(first = Math.pow(tdzBase, later), later = 3) { return first; }
try { early(); } catch (error) { console.log(error.name); }
console.log(events.join(","));
function effectfulExponent(base, getExponent) { return Math.pow(base, getExponent()); }
let evaluated = false;
const orderedBase = { valueOf() { console.log("argument first:", evaluated); return 2; } };
console.log(effectfulExponent(orderedBase, function () { evaluated = true; return 3; }));
