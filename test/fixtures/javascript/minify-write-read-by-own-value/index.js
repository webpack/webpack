function level(options) {
	options = options || {};
	return options.level;
}
function name(value) {
	value = String(value);
	return value.length;
}
function looped(options) {
	for (let i = 0; i < 2; i++) {
		options = options || { level: i };
		console.log(options.level);
	}
}
function shown(options) {
	const show = () => options;
	options = options || {};
	return options.level === show().level;
}
console.log(level(), level({ level: 1 }), name(12));
looped();
console.log(shown());
