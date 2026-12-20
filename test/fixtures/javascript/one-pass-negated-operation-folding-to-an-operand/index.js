(function (user) {
	var FLAG = false;
	if (!(FLAG || user.role === "admin")) console.log("denied");
	console.log("checked");
})({ role: "admin" });
(function (b, g) {
	if (!(b !== 1 && g() !== 1)) console.log("in", b);
	console.log("called");
})(Math.random() > 2, function () {
	return 0;
});
function chain(y, z) {
	var F = false;
	(y === 1 || F || z === 2) && console.log("chain", y, z);
}
chain(1);
chain(0, 0);
chain(0, 2);
