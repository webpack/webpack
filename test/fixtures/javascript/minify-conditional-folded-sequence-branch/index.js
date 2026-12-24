// A sequence a constant test leaves in a branch of `?:` runs on that side only.
const calls = [];
const alternate = (v) => {
	v ? calls.push(7) : false ? calls.push(8) : (calls.push(9), calls.push(10));
};
const consequent = (v) => {
	v ? (true ? (calls.push(7), calls.push(10)) : calls.push(8)) : calls.push(9);
};
const both = (v) => {
	v ? (1 ? (calls.push(1), calls.push(2)) : calls.push(3)) : 0 ? calls.push(4) : (calls.push(5), calls.push(6));
};
const nested = (v, w) => {
	v ? calls.push(1) : w ? calls.push(2) : 0 ? calls.push(3) : 0 ? calls.push(4) : (calls.push(5), calls.push(6));
};
const negated = (v) => {
	!(v ? calls.push(1) : 0 ? calls.push(2) : (calls.push(3), calls.push(4)));
};
for (const v of [true, false]) {
	alternate(v);
	consequent(v);
	both(v);
	nested(v, true);
	nested(v, false);
	negated(v);
}
console.log(calls.join());
