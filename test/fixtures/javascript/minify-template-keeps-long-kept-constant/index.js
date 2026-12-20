(function () {
	const REDACTED = "[REDACTED ****]";
	const ON = "on";
	function hide(keys, key) {
		return keys.has(key) ? REDACTED : key;
	}
	function scrub(url) {
		return url.replace(/a/g, `$1${REDACTED}@`) + url.replace(/b/g, `$1${REDACTED}`);
	}
	function tail(first, second) {
		return `${first}${second}${REDACTED}${ON}`;
	}
	function state(flag) {
		return flag ? ON : `${ON}`;
	}
	console.log(hide(new Set(["k"]), "k"), scrub("ab"), tail(1, 2), state(0));
})();
