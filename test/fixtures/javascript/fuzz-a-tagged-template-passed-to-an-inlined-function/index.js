function pure(value) {
	return value;
}
function tag(strings) {
	console.log(strings.raw[0]);
}
pure(tag`a`);
pure(tag`\n`);
