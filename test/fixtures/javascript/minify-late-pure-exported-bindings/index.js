var trace = [];
export var retained = 3;
export class Exported {
	static read() {
		return retained;
	}
}
function side() {
	trace.push("effect");
	return retained;
}
side();
console.log(Exported.read(), trace.join("|"));
