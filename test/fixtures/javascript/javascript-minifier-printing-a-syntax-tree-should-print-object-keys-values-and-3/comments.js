console.log(
	"notice",
	Object.keys({ .../*! retained spread */ { a: 1 } }).join()
);
console.log(
	"call",
	Object.keys({ ...{ b: 1 } }).join(/*! retained separator */ "|")
);
/*! retained Console */
console.log("parent", Object.keys({ ...{ c: 1 } }).join());
function keepDirective() {
	function boundary() {}
	("use strict");
	return this === void 0;
}
console.log("directive", keepDirective());
