var values = ["value"];
function index(value) {
	return values.indexOf(value);
}
function unused(value) {
	return index(value);
}
function search(value) {
	return index(value);
}
function read(index) {
	return values[index];
}
function lookup(value) {
	return read(search(value));
}
console.log(lookup("value"));

function visible(value) {
	return values.includes(value);
}
function kept(value) {
	return visible(value);
}
console.log(kept("missing"));
