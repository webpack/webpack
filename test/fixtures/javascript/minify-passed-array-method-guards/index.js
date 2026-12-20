const events = [];
function use(value) {
	events.push(value.keys().join(","));
}
use({ keys() { events.push("method"); return ["passed"]; } });
events.push({ keys() { return ["direct"]; } }.keys().join(","));
const value = {
	value: "receiver",
	keys() { return [this.value]; }
};
use(value);
console.log(events.join("|"));
