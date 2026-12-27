var left = 2, count = 1;
(function () {
	function visit(count) {
		increment();
		--left >= 0 && visit({});
	}
	visit(count++);
	function increment() {
		count++;
	}
})();
console.log(count);
