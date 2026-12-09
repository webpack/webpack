function upper() {
	var ref = ["foo"];
	var value = ref[1];
	return value.toUpperCase();
}
function member() {
	var text = "ab";
	var missing = text[5];
	return missing.x;
}
function construct() {
	var holes = [1, , 3];
	var hole = holes[1];
	return new hole();
}
[upper, member, construct].forEach(function (fn) {
	try {
		fn();
	} catch (error) {
		console.log(error.name);
	}
});
