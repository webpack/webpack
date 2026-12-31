// A write nothing reads goes, its value no reference where one reads otherwise.
var o = {
	f() {
		"use strict";
		return this === undefined;
	}
};
function asked() {
	var t;
	try {
		return typeof (t = missing);
	} catch (err) {
		return err.name;
	}
}
function lastAsked() {
	var t;
	try {
		return typeof (t = 1, missing);
	} catch (err) {
		return err.name;
	}
}
function called(a) {
	var t;
	return (t = a.f)();
}
function calledLast(a) {
	var t;
	return (t = 1, a.f)();
}
function calledTwice(a, b) {
	var t;
	return [(t = a.f)(), (t = b.f)(1)];
}
function tagged(a) {
	var t;
	return (t = a.f)`x`;
}
function evaluated(code) {
	var x = 2, t;
	return (t = eval)(code);
}
function askedMember(a) {
	var t;
	return typeof (t = a.f);
}
console.log(asked(), asked(), lastAsked(), lastAsked());
console.log(called(o), called(o), calledLast(o), calledLast(o));
console.log(calledTwice(o, o), calledTwice(o, o), tagged(o), tagged(o));
console.log(evaluated("typeof x"), evaluated("1"), askedMember(o), askedMember(o));
