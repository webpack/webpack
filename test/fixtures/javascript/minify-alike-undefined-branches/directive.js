function complete(flag) {
	return flag ? void 5 : void 0;
}
("use strict");
console.log(complete(0), complete(1));
function ownDirective() {
	"use strict";
	return void 0;
}
console.log(ownDirective());
