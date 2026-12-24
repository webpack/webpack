var log = [];
function note(value) {
	log.push(value);
	return value;
}
note("first"),
	(function (value, missing) {
		return value || note("dropped"), missing;
	})(1);
note("second"),
	(function (value) {
		return void (value || note("dropped"));
	})(1);
note("third"),
	!(function (value, missing) {
		return value ? 1 : note("dropped"), missing;
	})(1);
var held =
	(note("fourth"),
	(function (value, missing) {
		return value || note("dropped"), missing;
	})(1),
	note("value"));
note(held) &&
	(function (value, missing) {
		return value || note("dropped"), missing;
	})(1);
console.log(held, log.join());
