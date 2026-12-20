function describe(item, parent) {
	return [parent && parent.name, item.name].concat(item.values);
}
function show() {
	const item = { name: "items", values: [] };
	const parent = null;
	const result = describe(item, parent);
	console.log(result);
}
show();
