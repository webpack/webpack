// A branch only logging goes, and its test stays.
export function branches(a, b, run) {
	if (a) if (b()) console.log("nested");
	if (a) run(1);
	else if (b()) console.log("else if");
	if (a) console.log("kept else");
	else run(2);
	if (b()) console.log(run(3));
	else console.log("both");
}
// A call only logging runs nothing, wherever it stands.
export function calls(run) {
	function log(value) {
		console.log(value);
	}
	const value = (log("first"), run(4));
	run(5), log("second"), run(6), log("third");
	return value;
}
export function commented(a, run) {
	if (a) run(7);
	else /*! kept */ console.log("commented");
}
