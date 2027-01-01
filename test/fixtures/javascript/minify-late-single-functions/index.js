var log = [];
function define(target, properties) {
	for (var i = 0; i < properties.length; i++) {
		var descriptor = properties[i];
		descriptor.enumerable = descriptor.enumerable || false;
		Object.defineProperty(target, descriptor.key, descriptor);
	}
}
function create(Constructor, prototype, statics) {
	if (prototype) define(Constructor.prototype, prototype);
	if (statics) define(Constructor, statics);
	return Constructor;
}
var Made = (function () {
	function Made() {
		log.push("made");
	}
	create(Made, [{ key: "value", value: 1 }]);
	return Made;
})();
log.push(new Made().value);

function shown(value) {
	log.push(value);
	log.push(suffix);
}
function show(value, twice) {
	if (value) shown(value);
	if (twice) shown(twice);
}
var suffix = "outer";
(function (suffix) {
	show(suffix);
	log.push(suffix);
})("inner");

function sloppy() {
	log.push(typeof this);
	return this;
}
function asked(value, twice) {
	if (value) value.push(sloppy() === undefined);
	if (twice) sloppy();
}
(function () {
	"use strict";
	asked(log);
})();

function core(Value) {
	var made = { init: init, kept: kept, INTERNAL: { also: also } };
	function init(name) {
		return new Value(name, made);
	}
	function also() {
		return made.kept() + 1;
	}
	function kept() {
		return kept.count++;
	}
	kept.count = 1;
	return made;
}
function wrapped() {
	var made = core(Array);
	made.extra = made.init(1).length;
	return made;
}
var instance = wrapped();
log.push(instance.extra, instance.INTERNAL.also(), instance.kept());

function looped() {
	var made = [];
	for (var i = 0; i < 2; i++) made.push(once);
	function once() {}
	return made[0] === made[1];
}
log.push(looped());
console.log(log.join());
