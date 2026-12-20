var count = 2;
(function () {
	if (count-- <= 0) return;
	({ value: "ff".split("").length });
})();
console.log(count);

count = 0;
(function () {
	if (!count--) return;
	({ value: "ff".split("").length });
})();
console.log(count);

var log = [];
(function () {
	if (count-- <= 0) return;
	({ value: "ff".split("").length });
	({ value: "ff".split("").length });
})();
(function () {
	if (count-- > 0) return;
	({ value: "ff".split("").length });
	log.push("kept");
	({ value: "ff".split("").length });
})();
console.log(count, log.join());
