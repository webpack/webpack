function rect() {
	try {
		return (function (element) {})().width;
	} catch (error) {
		return error.name;
	}
}
console.log(rect());
