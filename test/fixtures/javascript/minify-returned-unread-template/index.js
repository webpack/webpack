var log = [];
function value(name) {
	return {
		toString: function () {
			log.push(name);
			return name;
		}
	};
}
// Each call's value goes unread, so each template keeps only what converts.
(function (first, second) {
	log.push("body");
	return `first ${first} then ${second ? "on" : "off"} and ${second}!`;
})(value("a"), value("b"));
(function (part) {
	return (log.push("arrow"), `<${part}>`);
})(value("c"));
(function (part) {
	if (part) return `kept ${part}`;
	log.push("none");
})(value("d"));
// Read, the template keeps its text.
var read = (function (part) {
	return `read ${part}`;
})(value("e"));
console.log(log.join(), read);
