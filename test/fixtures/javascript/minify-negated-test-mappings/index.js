function select(key, isProto, hasOwnProperty, object) {
	if (!(key == "constructor" && (isProto || !hasOwnProperty.call(object, key)))) {
		for (var index = 0; index < 2; index++) console.log(key, index);
	}
}
function repeat(condition, state) {
	if (!(!condition || condition(state))) {
		for (var index = 0; index < 2; index++) console.log(state, index);
	}
}
select("name", false, Object.prototype.hasOwnProperty, {});
select("constructor", false, Object.prototype.hasOwnProperty, {});
repeat(function (state) { return state < 2; }, 0);
repeat(null, 0);
