function next() {
	console.log("default");
	return 1;
}
function pick(value = next()) {
	return value;
}
console.log(pick(), pick(3), pick(undefined));
