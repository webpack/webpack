var x = 4;
function negated() {
	var value = /* kept */ -x;
	return (function (p) {
		return -p;
	})(value);
}
console.log(negated(), negated(), x);
