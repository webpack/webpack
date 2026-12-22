function ordinary() {
	var object = { f: function (value) { console.log(value.name, value.length, typeof value.prototype, value === object.f); } };
	object.f(object.f);
}
function arrow() {
	var object = { f: value => { console.log(value.name, value.length, typeof value.prototype, value === object.f); } };
	object.f(object.f);
}
function receiver() {
	var object = { f: function (value = this) { console.log(value === object); } };
	object.f();
}
function collision() {
	var f = "outer";
	var object = { f: value => console.log(f, value.name) };
	object.f(object.f);
}
function nestedCollision(f) {
	var object = { f: value => { console.log(f, value.name); } };
	object.f(object.f);
}
function escaped() {
	var object = { f: function (value) { console.log(value.name); } };
	console.log(Object.keys(object).join(), object.f.name);
	object.f(object.f);
}
function written() {
	var object = { f: value => { console.log("original", value); } };
	object.f = function replacement(value) { console.log("replacement", value); };
	object.f(3);
}
function pinned() {
	var object = { f: function () { console.log(this === object); } };
	eval("object.f()");
}
function named() {
	var object = { f: function ownName(value) { console.log(value === ownName, value.name); } };
	object.f(object.f);
}
function method() {
	var object = { f(value) { console.log(value.name, typeof value.prototype); } };
	object.f(object.f);
}
function inherited() {
	var object = { __proto__: value => { console.log(typeof value, value === object.__proto__); } };
	object.__proto__(object.__proto__);
}
function reserved() {
	var object = { default: value => { console.log(value.name); } };
	object.default(object.default);
}
function unicode() {
	var object = { \u{10400}: function (value) { console.log(value.name); } };
	object["\u{10400}"](object["\u{10400}"]);
}
ordinary();
arrow();
receiver();
collision();
nestedCollision("captured");
escaped();
written();
pinned();
named();
method();
inherited();
reserved();
unicode();
