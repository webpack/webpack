var events = [];
function keepClass() {
	let saved;
	var unused = class Named {
		static value = (events.push("static"), saved = Named);
		run() {
			return saved === Named;
		}
	};
	return saved;
}
var C = keepClass();
console.log(events.join("|"), C.value === C, new C().run());

function throwingClass() {
	let saved;
	var unused = class Named {
		static value = (events.push("throw"), missing(), saved = Named);
	};
	return saved;
}
try {
	throwingClass();
} catch (error) {
	console.log(error.name, events.join("|"));
}
