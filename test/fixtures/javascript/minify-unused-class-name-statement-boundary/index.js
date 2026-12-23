var events = [];
function getObject() {
	events.push("object");
	return {};
}
class UnreadBoundary {
	static #value;
	static { #value in getObject(); }
}
(function () { console.log(events.join(",")); })();
