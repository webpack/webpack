function barrier() {
	var unused = 0;
	("use strict");
	return this === undefined;
}
function existing() {
	"use strict";
	var unused = 0;
	return this === undefined;
}
console.log(barrier(), existing());
