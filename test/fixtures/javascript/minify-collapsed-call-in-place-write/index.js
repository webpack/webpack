var exported = {};
(function (module) {
	var UnicodeTrie, inflate;
	inflate = load(311);
	UnicodeTrie = (function () {
		function UnicodeTrie(data) {
			this.data = inflate(data);
		}
		UnicodeTrie.prototype.get = function () {
			return this.data;
		};
		return UnicodeTrie;
	})();
	module.exports = UnicodeTrie;
})(exported);
function load(id) {
	return function (data) {
		return data + id;
	};
}
console.log(new exported.exports(1).get());
