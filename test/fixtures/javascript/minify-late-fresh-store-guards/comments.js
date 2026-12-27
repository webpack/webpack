var moved = (function () {
	function returned() {
		/*! moved function */
	}
	return returned;
})();
moved.discard = console.log("moved");
(0, {}).discard = /*! value */ console.log("rhs");
(0,
function () {
	"use strict"; /*! body */
}).discard = console.log("directive");
console.log("done");
