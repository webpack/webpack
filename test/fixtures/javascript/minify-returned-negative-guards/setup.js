var calls = [];
var accepted = true;
var throws = false;
function eventsApi(receiver, name, key, values) {
	calls.push([name, key, values.length].join(":"));
	if (throws) throw new Error("guard");
	return accepted;
}
