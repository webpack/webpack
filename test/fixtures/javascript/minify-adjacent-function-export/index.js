const development = false;
function assertEqual() {
	if (development) throw Error("unused");
}
export { assertEqual };
export class Handler {
	set() {
		if (development) check();
	}
}
function alias() {}
export { alias as renamed };

function commented() {}
/*! keep this comment */
export { commented };

function second() {}
export { second };
