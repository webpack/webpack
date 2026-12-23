function report(values) {
	console.log(values.map(value => Number.isNaN(value) ? "nan" : value === Infinity ? "+inf" : value === -Infinity ? "-inf" : String(value)).join());
}
report([NaN, 1 / 0, -1 / 0, 1 / -0, 0 / 0]);
report([NaN, 1 / 0, 0 / 0]);
report([NaN, 1 / 0, -1 / 0, 9]);
report([NaN, , 1 / 0, -1 / 0]);
report([NaN, ...[1 / 0], -1 / 0]);
report([NaN, /*! keep nonfinite */ 1 / 0, -1 / 0]);
function shadow(NaN) {
	report([NaN, 1 / 0, -1 / 0, 1 / -0]);
}
shadow(7);
function replaced(Number) {
	report([Number.NaN, 1 / 0, -1 / 0]);
}
replaced({ get NaN() { console.log("getter"); return 8; } });
function pinned() {
	var NaN = 5;
	eval("NaN = 9");
	report([NaN, 1 / 0, -1 / 0]);
}
pinned();
console.log(NaN, -NaN, NaN ** 2, Object.is(-0, 0));
