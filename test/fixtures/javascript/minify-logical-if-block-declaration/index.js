function noop() {
	return;
}
function read(load) {
	let value = load();
	if (value !== undefined) {
		let unused = noop(value.key);
	}
}
read(() => ({ key: 1 }));
read(() => undefined);
