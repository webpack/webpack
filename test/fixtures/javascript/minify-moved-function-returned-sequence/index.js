var count = 0;
function step() {
	count++;
	return "step";
}
(function (read) {
	console.log(read(), count);
})(function () {
	return step(), 3;
});
(function (read) {
	console.log([read()], read.length);
})(function () {
	return step(), 4;
});
(function (read) {
	read();
	console.log(count);
})(function () {
	return step(), 5;
});
var total = 1;
(function (read) {
	total += read();
})(function () {
	return (total = 2), 1;
});
console.log(total);
