function same(value) {
	return value;
}
new (function () {
	/*#__PURE__*/ same(
		new (function () {
			console.log("inner");
		})()
	);
})();
({ length: same });
