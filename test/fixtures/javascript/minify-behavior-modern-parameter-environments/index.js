(function (value = 1, read = () => value) {
	var value;
	const bodyRead = () => value;
	value++;
	console.log("separate", read(), bodyRead());
})();
(function ({ value = 3 } = {}, read = () => value) {
	var value;
	value = 5;
	console.log("pattern", read(), value);
})();
try {
	(function (first = later, later = 2) { console.log(first, later); })();
} catch (error) { console.log("later", error.name); }
(function (value = eval("2"), read = () => value) {
	var value;
	eval("value = 4");
	console.log("eval", read(), value);
})();
let callbacks = [];
for (let value of [1, 2, 3]) callbacks.push(() => value);
console.log(callbacks.map(read => read()).join("|"));
