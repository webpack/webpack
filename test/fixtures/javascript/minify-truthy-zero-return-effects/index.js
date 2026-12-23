function Predicate() {
 this.check = function(value) { return !!(value || value === 0); };
}
const predicate = new Predicate();
const touched = { valueOf() { throw new Error("unexpected conversion"); } };
console.log([0, -0, null, undefined, false, NaN, "", 1, "ok", touched, Symbol("value")].map(value => predicate.check(value)).join(","));
function plain(value) { return value || value === 0; }
function different(left, right) { return !!(left || right === 0); }
function alreadyFirst(value) { return !!(value || 0 === value); }
console.log(plain(0), different(false, 1), alreadyFirst(0), alreadyFirst(null));
