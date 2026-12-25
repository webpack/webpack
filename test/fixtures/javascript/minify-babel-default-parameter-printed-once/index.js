var exported = {};
!(function (factory) {
	exported.value = factory();
})(function () {
	var helpers = {
		get: function () {
			var value =
				arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
			return value;
		}
	};
	return helpers;
});
console.log(exported.value.get(), exported.value.get(5), exported.value.get.length);
