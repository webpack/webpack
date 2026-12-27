(function () {
	var privateValue = (function () { var n = 2; n *= 6; return n; })();
	observe(privateValue);
})();
(function () { console.log(eval("typeof privateValue")); })();
var value = (function () { var n = 2; n *= 6; return n; })();
observe(value);
console.log("after");
