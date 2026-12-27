var events = [];
var key = {
	toString: function () {
		events.push("key");
		return "method";
	}
};
class Thing {
	[key]() {
		return 1;
	}
}
var instance = new Thing();
events.push("after");
console.log(events.join(), instance.method());
