var events = [];
var object = { get url() { events.push("get url"); return "object"; } };
function mix(target, value) {
	events.push("mix " + (value === object ? "object" : value));
	target.used = true;
}
console.log(makeRequests(["string", object, {}], mix).length);
console.log(events.join(","));
events.length = 0;
try {
	makeRequests([{ get url() { throw new Error("url"); } }], mix);
} catch (error) { console.log(error.message); }
console.log(events.join(","));
