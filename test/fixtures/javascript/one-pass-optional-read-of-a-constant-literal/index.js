function object() {
	const options = { key: 42 };
	return options?.key + 1;
}
function array() {
	const list = [1, 2];
	return list?.[1];
}
function nested() {
	const options = { inner: { value: 3 } };
	return options.inner?.value;
}
function unknown(key) {
	const options = { key: 42 };
	return options?.[key];
}
console.log(object(), array(), nested(), unknown("key"));
