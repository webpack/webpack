function get(value) {
	if (!value.active) return undefined;
	return value;
}
function select(value) {
	if (value === undefined) return undefined;
	if (value) return value;
	return "empty";
}
function shadow(undefined) {
	if (undefined) return undefined;
	return 2;
}
console.log(get({ get active() { console.log("get"); return false; } }), get({ active: true }));
console.log(select(), select(0), select(3), [1, 0].map(shadow));
