var lengths = [];
(function measure(first) {
	lengths.push(measure.length);
})();
var named = function count(first, second) {
	return count.length;
};
lengths.push(named());
if (lengths.length) {
	skip: function kept() {}
}
console.log(lengths.join());
