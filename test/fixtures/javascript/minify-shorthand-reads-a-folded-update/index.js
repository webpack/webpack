function postfix() {
	let count = 0;
	count++;
	return { count };
}
function prefix() {
	let count = 0;
	++count;
	return { count };
}
function compound() {
	let count = 2;
	count *= 3;
	return { count };
}
function concatenated() {
	let count = "a";
	count += "b";
	return { count };
}
function repeated() {
	let count = 0;
	count++;
	++count;
	return { first: 1, count };
}
console.log(
	JSON.stringify([postfix(), prefix(), compound(), concatenated(), repeated()])
);
