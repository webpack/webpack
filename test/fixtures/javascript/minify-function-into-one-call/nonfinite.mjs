var values = [];
function collect(value) {
	values.push(String(value), Object.is(value, -0));
}
collect((value => value / value)(0));
collect((value => value / 0)(1));
collect((value => -value / 0)(1));
collect((value => value ? 0 : -0)(0));
collect((value => void value)(1));
console.log(values.join("|"));
