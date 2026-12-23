(function (test) {
	while (test());
})(function run() {
	console.log(typeof run);
});
let count = 0;
(function (test) {
	while (test());
})(function () {
	return ++count < 3;
});
console.log(count);
