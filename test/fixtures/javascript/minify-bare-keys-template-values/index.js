class Record {
	"label" = "alpha";
	static "kind" = "record";
}
const data = {
	get "value"() { return "beta"; },
	"name": "gamma"
};
console.log(new Record().label, Record.kind, data.value, data.name);
