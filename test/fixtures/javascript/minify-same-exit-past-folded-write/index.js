var INVALID_HOST = "Invalid host";
function parseHost(url, input) {
	var result;
	if (input.charAt(0) == "[") {
		if (input.charAt(input.length - 1) != "]") return INVALID_HOST;
		result = parseNumber(input.slice(1, -1));
		if (!result) return INVALID_HOST;
		url.host = result;
	} else {
		if (/\s/.test(input)) return INVALID_HOST;
		result = parseNumber(input);
		if (result === null) return INVALID_HOST;
		url.host = result;
	}
}
function parseNumber(text) {
	return /^\d+$/.test(text) ? +text : null;
}
var url = {};
console.log(parseHost(url, "[12]"), url.host, parseHost(url, "[x]"), parseHost(url, "7"), url.host, parseHost(url, "a b"));
