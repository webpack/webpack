var trace = [];
function effect() { trace.push("effect"); return 0; }
function converted(value) {
	var unused = effect();
	switch ("Bar" + value / 4) { case 0: return missing; }
	return "after";
}
console.log(converted({ valueOf: function () { trace.push("convert"); return 8; } }) + ":" + trace.join(","));
for (var value of [1n, Symbol("value")]) {
	trace = [];
	try { converted(value); console.log("lost"); }
	catch (error) { console.log(error.name + ":" + trace.join(",")); }
}
function nested(flag, value) {
	if (flag) {
		var unused = effect();
		switch ("Bar" + value) { case 0: return missing; }
	} else return "else";
	return "after";
}
trace = [];
console.log(nested(false, 0) + ":" + trace.join(","));
console.log(nested(true, 1) + ":" + trace.join(","));
function loop(flag, value) {
	if (flag)
		for (var i = 0; i < 1; i++) {
			var unused = effect();
			switch ("Bar" + value) { case 0: return missing; }
		}
	else return "else";
	return "after";
}
trace = [];
console.log(loop(false, 0) + ":" + trace.join(","));
console.log(loop(true, 1) + ":" + trace.join(","));
function lexical(value) {
	var unused = effect();
	let key = "Bar" + value;
	switch (key) { case 0: return missing; }
	return "lexical";
}
trace = [];
console.log(lexical(2) + ":" + trace.join(","));
function multiple(value) {
	var first = effect(), second = effect();
	switch ("Bar" + value) { case 0: return missing; }
	return "multiple";
}
trace = [];
console.log(multiple(3) + ":" + trace.join(","));
