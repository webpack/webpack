var events = [];
function effect() {
	events.push("effect");
}
function initial() {
	var local = void effect();
	return local;
}
function assigned() {
	var local = void (local = 3);
	return local;
}
function captured() {
	var local = void (function() {
		local = 4;
	})();
	return local;
}
function parameter(local) {
	var local = void effect();
	return local;
}
function defaulted(local = 2) {
	var local = void effect();
	return local;
}
function loop() {
	for (var i = 0; i < 2; i++) {
		var local = void events.push(local);
		local = 5;
	}
	return local;
}
function readInitial() {
	var local = void read();
	function read() {
		events.push(local);
	}
	return local;
}
console.log(initial(), assigned(), captured(), parameter(2), defaulted(), loop(), readInitial());
console.log(events.join(","));
