const output = { fast: false, log: console.log };
function many(target, values) {
	if (target.fast) {
		target.log(values[0]);
		return;
	}
	for (const value of values) target.log(value);
}
function one(target, value) {
	if (target.fast) {
		target.log(value.id);
		return;
	}
	target.log(value.id + 1);
}
function write(target, value) {
	if (Array.isArray(value.data)) {
		many(target, value.data);
		return;
	}
	one(target, value);
}
write(output, { data: [1, 2] });
write(output, { id: 5 });

function keep(value) {
	if (value) {
		console.log("before");
		return console.log("return");
	}
	console.log("rest");
}
keep(true);
keep(false);

const report = { write: console.log };
function calculates(target, number) {
	let result = number + 1;
	target.write(result);
}
function trace(target, number) {
	if (number > 1) {
		calculates(target, number);
		return;
	}
	target.write(number);
}
trace(report, 0);
trace(report, 3);
