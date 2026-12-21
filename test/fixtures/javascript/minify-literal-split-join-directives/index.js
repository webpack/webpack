var directive = "use strict".split("").join("");
directive;
console.log(
	"top",
	(function () {
		return this === undefined;
	})()
);
function strictness() {
	var directive = "use strict".split("").join("");
	directive;
	return this === undefined;
}
console.log("function", strictness());
