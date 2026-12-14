var events = [];
function value(label, number) {
	return {
		valueOf: function () { events.push(label + ":value"); return number; },
		toString: function () { events.push(label + ":string"); return label; }
	};
}
var first = value("first", 2);
var second = value("second", 3);
console.log(first + second, first < second, first == 2);
var object = {};
object[first] = second;
console.log(object.first === second, String(first), Number(second));
var broken = {
	valueOf: function () { events.push("bad:value"); return {}; },
	toString: function () { events.push("bad:string"); return {}; }
};
try { console.log(+broken); } catch (error) { console.log(error.name); }
console.log(events.join("|"));
