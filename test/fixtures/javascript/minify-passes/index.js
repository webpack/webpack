const k = (() => {
	let x = 1;
	return x;
})();
(function () {
	let obj = { value: 42 };
	console.log(obj.value, k);
})();
if (k) {
	skip: function kept() {}
}
