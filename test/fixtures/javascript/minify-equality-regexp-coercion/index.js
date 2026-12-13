var state = 0;
RegExp.prototype.toString = function () {
	return String(state);
};
function next() {
	state = 1;
	return 0;
}
console.log(-/x/ === next());
