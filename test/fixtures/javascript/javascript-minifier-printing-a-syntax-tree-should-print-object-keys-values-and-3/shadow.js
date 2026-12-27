(function (Object) {
	console.log("shadow", Object.keys({ ...{ a: 1 } }).join());
})({
	keys: function (value) {
		return [value.a + 4];
	}
});
function deadZone() {
	console.log(Object.keys({ ...{ a: 1 } }).join());
	let Object = {};
}
try {
	deadZone();
} catch (error) {
	console.log("tdz", error.name);
}
(function (Object) {
	console.log("eval", eval("Object.keys({a:1}).join()"));
})({
	keys: function () {
		return ["evaluated"];
	}
});
