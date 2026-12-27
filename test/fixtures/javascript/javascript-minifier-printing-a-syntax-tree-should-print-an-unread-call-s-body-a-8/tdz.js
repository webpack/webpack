function local(a) {
	if (a) return value;
	let value = 4;
	return value;
}
try {
	console.log(local(1));
} catch (e) {
	console.log(e.name);
}
console.log(local(0));
function captured(a) {
	return a ? later : "no";
}
try {
	console.log(captured(1));
} catch (e) {
	console.log(e.name);
}
let later = "late";
console.log(captured(1));
