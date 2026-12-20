function format(input) {
	var text, sign = input < 0 ? "-" : "";
	text = Math.abs(input).toFixed(2);
	var parts = (text += "").split(".");
	return sign + parts[0];
}
const input = {
	valueOf() {
		console.log("coerce");
		return -2;
	}
};
console.log(format(input), format(7));
