var text = "1/;console.log('text ran');//";
(function (px, mk) {
	[mk(), px][0] / text;
	console.log("array read");
})(1, function () {
	return { v: 1 };
});
(function () {
	({ v: 1 } / text > 60 || false) && console.log("compared");
	console.log("or fold");
})();
(function (e, d) {
	(e.x !== 1 || d !== 1) && console.log("swapped");
	console.log("after");
})({ x: 1 }, Math.random() > 2);
(function (y) {
	(y.a || false) && console.log("member");
})({ a: 1 });
