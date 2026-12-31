const call = (fn) => fn(1);
function first(item) {
	var value = call(() => (item ? null : String(item)));
	return String(value || value);
}
function once() {
	var value = call(() => console.log("once"));
	return value || value;
}
function method() {
	var value = call.bind(null, () => "bound");
	return (value && value)();
}
console.log(first(null), once(), once(), method());
