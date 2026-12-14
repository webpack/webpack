//! outer
"use strict";
export function f() {
	//! inner
	"use strict";
	console.log(this);
}
