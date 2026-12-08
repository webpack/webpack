var log = [];
function g(value) {
	log.push(value);
	return value;
}
var a = 1;
// A comparison nobody reads runs its sides, a template only what it holds.
a == `x${g(2)}`;
`y${g(3)}z` === a;
1 < `x${g(4)}y${g(5)}`;
// So does one leading a sequence.
(a == `x${g(6)}`, g(7));
// A `delete` of no reference nobody reads runs what it takes, which nobody reads.
delete !g(8);
delete void g(9);
console.log(log.join());
