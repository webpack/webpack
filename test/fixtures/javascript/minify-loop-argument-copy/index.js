let output = [];
for (var index = 0; index < 3; index++) {
	var value = index, record = { a: value }, copy = record.a;
	output.push(value, copy);
}
console.log(output.join());
