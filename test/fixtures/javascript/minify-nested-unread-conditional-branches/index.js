function select(a, b) {
	b ? false : (b = a) ? -1 : console.log("selected");
	console.log("after", b);
}

function value(a, b) {
	return b ? false : (b = a) ? -1 : console.log("value");
}

select(0, 0);
select(1, 0);
select(0, 1);
console.log(value(0, 0), value(1, 0), value(0, 1));

function compare(left, right, skip) {
	skip ? false : left < right ? -1 : console.log("compared");
}

const operand = {
	valueOf() {
		console.log("convert");
		return 2;
	}
};
compare(operand, 3, false);
compare(operand, 1, false);
compare(operand, 1, true);

function compound(a, b) {
	a ? b ? console.log("and") : 0 : 0;
	a ? 0 : b ? console.log("or-and") : 0;
	a ? b ? 0 : console.log("and-or") : 0;
	a ? console.log("pure test") ? 1 : 2 : 0;
}

compound(false, false);
compound(false, true);
compound(true, false);
compound(true, true);
