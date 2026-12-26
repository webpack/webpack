// A call that gives a list or a text joins as that, once nothing else runs.
function list(value) {
	return given;
}
try {
	(function* () {})(list(2).join());
} catch (error) {
	say(error.name);
}
function measures(value) {
	return (() => ("a\nb"))().length;
}
say(measures(say(1)));
