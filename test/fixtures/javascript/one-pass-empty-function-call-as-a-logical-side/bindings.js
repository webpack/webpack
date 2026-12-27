function visible() {}
console.log(visible === visible);
function run(value) {
	function visible() {}
	const property = { visible };
	console.log(property.visible === visible);
	try {
		throw value;
	} catch (visible) {
		console.log(visible);
	}
	return property.visible;
}
console.log(typeof run(3));
