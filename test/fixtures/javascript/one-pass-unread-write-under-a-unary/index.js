var source = { value: 3, flag: "" };
function negated(value) {
	return !(value = source.flag);
}
function signed(value, other) {
	return -(value = other);
}
function voided(value) {
	return void (value = source.value);
}
function typed(value) {
	try {
		return typeof (value = notDeclaredAnywhere);
	} catch (error) {
		return error.name;
	}
}
console.log(negated(1), signed(1, 4), voided(1), typed(1));
