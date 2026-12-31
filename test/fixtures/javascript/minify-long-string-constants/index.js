const kept = "PASS";
const longer_name = "a value longer than its name";
const nothing = null;
(function (log) {
	var letters = "abcdefghijklmnopqrstuvwxyz0123456789";
	var digits = "[" + letters + "]";
	var either = "(?:" + digits + "|" + letters + ")";
	var once = "^" + either + "$";
	var mixed = "x" + letters + 1 + letters;
	var parts = "<" + [letters, digits, "$"].join("|") + ">";
	var several = "~" + letters + (digits + ";" + either);
	log(several, several);
	log(letters, letters, digits, digits, either, either);
	log(RegExp(once).test(letters), mixed, parts, parts, "(" + (letters + "-") + digits + ")");
	log("[" + [1, 2].join("") + "]", "<" + letters.length + ">");
})(console.log);
console.log(kept);
console.log(longer_name);
console.log(nothing);
