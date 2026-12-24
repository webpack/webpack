// Each part reads `firstName` off the global object by a way of its own, so
// mangling may not rename it. A test prints and runs every part alone.
// part
var firstName = 1;
var stringify = "stringify";
console.log(JSON[stringify](this, ["firstName"]));
// part
var firstName = 1;
var m = "stringify";
console.log(JSON[m](this, ["firstName"]));
// part
var firstName = 1;
var assign = "assign";
console.log(Object[assign]({}, this).firstName);
// part
var firstName = 1;
var m = "assign";
console.log(Object[m]({}, this).firstName);
// part
var firstName = 1;
var k = "k";
var holder = { [k + "ey"]: this };
console.log(holder[k + "ey"].firstName);
// part
var firstName = 1;
var k = "key";
var holder = { [k]: this };
console.log(holder.key.firstName);
// part
var firstName = 1;
var k = "key";
var holder = { key: this };
console.log(holder[k].firstName);
// part
var firstName = 1;
var k = "k";
function f() {
	return { [k + "ey"]: this };
}
console.log(f().key.firstName);
// part
var firstName = 1;
var k = "k";
function f() {
	return { key: this };
}
console.log(f()[k + "ey"].firstName);
// part
var firstName = 1;
var i = 0;
var a = [this];
console.log(a[i].firstName);
// part
var firstName = 1;
var i = 0;
console.log([this][i].firstName);
// part
var firstName = 1;
var k = "key";
console.log({ key: this }[k].firstName);
// part
var firstName = 1;
var k = "key";
console.log({ [k]: this }.key.firstName);
// part
var firstName = 1;
var p = "first";
console.log(this[`${p}Name`]);
// part
var firstName = 1;
var p = "first";
console.log(this?.[p + "Name"]);
// part
var firstName = 1;
var p = "first";
console.log(globalThis[p + "Name"]);
// part
var firstName = 1;
var g = "get";
console.log(Reflect[g](this, "firstName"));
// part
var firstName = 1;
var g = "get";
console.log(Reflect[`${g}`](this, "firstName"));
// part
var firstName = 1;
var g = "get";
console.log(Reflect[g]?.(this, "firstName"));
// part
var firstName = 1;
var g = "get";
console.log(Reflect?.[g](this, "firstName"));
// part
var firstName = 1;
var g = "get";
console.log(Reflect[g].call(null, this, "firstName"));
// part
var firstName = 1;
console.log(Reflect.get.call(null, this, "firstName"));
// part
var firstName = 1;
var g = "get";
console.log(Reflect[g].apply(null, [this, "firstName"]));
// part
var firstName = 1;
console.log(Reflect.get.apply(null, [this, "firstName"]));
// part
var firstName = 1;
var c = "call";
console.log(Reflect.get[c](null, this, "firstName"));
// part
var firstName = 1;
var o = "hasOwnProperty";
console.log(this[o]("firstName"));
// part
var firstName = 1;
var o = "hasOwnProperty";
console.log(Object.prototype[o].call(this, "firstName"));
// part
var firstName = 1;
var c = "call";
console.log(Object.prototype.hasOwnProperty[c](this, "firstName"));
// part
var firstName = 1;
var g = "get";
console.log(Reflect[g].bind(null, this)("firstName"));
// part
var firstName = 1;
console.log(Object.keys(this).includes("firstName"));
// part
var firstName = 1;
var m = "keys";
console.log(Object[m](this).includes("firstName"));
// part
var firstName = 1;
var m = "entries";
console.log(Object[`${m}`](this).some((e) => e[0] === "firstName"));
// part
var firstName = 1;
function f(i) {
	return arguments[i].firstName;
}
console.log(f(1, this));
// part
var firstName = 1;
function f() {
	var i = 0;
	return arguments[i].firstName;
}
console.log(f(this));
// part
var firstName = 1;
function f(x) {
	return x.firstName;
}
var c = "call";
console.log(f[c](null, this));
// part
var firstName = 1;
function f(x) {
	return x.firstName;
}
var a = "apply";
console.log(f[a](null, [this]));
// part
var firstName = 1;
function f(x) {
	return x.firstName;
}
var b = "bind";
console.log(f[b](null, this)());
// part
var firstName = 1;
var o = {
	m: function (x) {
		return x.firstName;
	}
};
var k = "m";
console.log(o[k](this));
// part
var firstName = 1;
var k = "m";
var o = {
	[k]: function (x) {
		return x.firstName;
	}
};
console.log(o.m(this));
// part
var firstName = 1;
var k = "m";
var o = {};
o[k] = function (x) {
	return x.firstName;
};
console.log(o.m(this));
// part
var firstName = 1;
var o = {};
o.held = this;
console.log(o.held.firstName);
// part
var firstName = 1;
var k = "held";
var o = {};
o[k] = this;
console.log(o.held.firstName);
// part
var firstName = 1;
var { ["first" + "Name"]: q } = this;
console.log(q);
// part
var firstName = 1;
var k = "key";
var { [k]: g } = { key: this };
console.log(g.firstName);
// part
var firstName = 1;
var { key: g } = { key: this };
console.log(g.firstName);
// part
var firstName = 1;
var g = "get",
	R = Reflect;
console.log(R[g](this, "firstName"));
// part
var firstName = 1;
var e = "eval";
console.log(this[e]("firstName"));
// part
var firstName = 1;
var e = "ev";
console.log(globalThis[e + "al"]("firstName"));
// part
var firstName = 1;
var m = "map";
console.log([this][m]((x) => x.firstName)[0]);
// part
var firstName = 1;
console.log(this.firstName);
// part
var firstName = 1;
function f(o) {
	return o.g.firstName;
}
console.log(f({ g: this }));
// part
var firstName = 1;
function f({ firstName: q }) {
	return q;
}
console.log(f(this));
// part
var firstName = 1;
function f(...r) {
	return r[0].firstName;
}
console.log(f(this));
// part
var firstName = 1;
function f(x = this) {
	return x.firstName;
}
console.log(f());
// part
var firstName = 1;
var f = () => ({ g: this });
console.log(f().g.firstName);
// part
var firstName = 1;
var x;
var y = (x = this);
console.log(y.firstName);
// part
var firstName = 1;
var x;
console.log((x = this).firstName);
// part
var firstName = 1;
var o = { g: this };
console.log((o?.g).firstName);
// part
var firstName = 1;
var o = { g: this };
console.log(o?.g.firstName);
// part
var firstName = 1;
var o = { g: this };
console.log(o?.["g"]?.firstName);
// part
var firstName = 1;
function f(x) {
	return x;
}
console.log(f(this).firstName);
// part
var firstName = 1;
function f(x) {
	return x;
}
console.log(f(f(this)).firstName);
// part
var firstName = 1;
var o = {
	get g() {
		return globalThis;
	}
};
console.log(o.g.firstName);
// part
var firstName = 1;
var self = this;
console.log(self.self.firstName);
// part
var firstName = 1;
var o = {
	f() {
		return globalThis;
	}
};
console.log(o.f().firstName);
// part
var firstName = 1;
var o = { g: this },
	p = o;
console.log(p.g.firstName);
// part
var firstName = 1;
function f() {
	return this;
}
console.log(f?.().firstName);
// part
var firstName = 1;
function f() {
	return this;
}
console.log(f.call(null).firstName);
// part
var firstName = 1;
function f() {
	return this;
}
console.log(f.call().firstName);
// part
var firstName = 1;
function f() {
	return this;
}
console.log((0, f)().firstName);
// part
var firstName = 1;
function f() {
	return function () {
		return this;
	};
}
console.log(f()().firstName);
// part
var firstName = 1;
console.log(`${JSON.stringify(this, ["firstName"])}`);
// part
var firstName = 1;
console.log(Object.entries(this).filter((e) => e[0] === "firstName")[0][1]);
// part
var firstName = 1;
with (this) {
	console.log(firstName);
}
// part
var firstName = 1;
var k = ["firstName"];
console.log(this[k]);
// part
var firstName = 1;
var n = "firstName";
console.log(n in this);
// part
var firstName = 1;
var o = {};
Object.assign(o, { g: this });
console.log(o.g.firstName);
// part
var firstName = 1;
console.log(Object.getOwnPropertyDescriptors(this).firstName.value);
// part
var firstName = 1;
console.log(Object.getOwnPropertyDescriptor(this, "firstName").value);
// part
var firstName = 1;
console.log(this.propertyIsEnumerable("firstName"));
// part
var firstName = 1;
console.log(Object(this).firstName);
// part
var firstName = 1;
console.log(Object.create(this).firstName);
// part
var firstName = 1;
var self = this;
var { key: self } = { key: self };
console.log(self.firstName);
// part
var firstName = 1;
console.log((this ? this : 0).firstName);
// part
var firstName = 1;
var o = {};
o.read = function (value) {
	return value.firstName;
};
console.log(o.read(this));
// part
var firstName = 1;
console.log(Reflect.apply((value) => value.firstName, null, [this]));
// part
var firstName = 1;
console.log(Reflect.set({}, "key", this) && Reflect.has(this, "firstName"));
// part
var firstName = 1;
console.log("firstName" in { g: this }.g);
// part
var firstName = 1;
var evaluate = eval;
var again = evaluate;
console.log(again("firstName"));
// part
var firstName = 1;
var construct = Function;
var again = construct;
console.log(again("return firstName")());
// part
var firstName = 1;
var { ...rest } = this;
console.log(rest.firstName);
// part
var firstName = 1;
console.log({ ...this }.firstName);
// part
var firstName = 1;
var c = { ...this };
console.log(c.firstName);
// part
var firstName = 1;
function f() {
	return arguments[0].firstName;
}
console.log(f(this));
// part
var firstName = 1;
for (var k in this) if (k === "firstName") console.log(k);
// part
var firstName = 1;
var h = { g: this };
h.g.firstName = 2;
console.log(firstName);
// part
var firstName = 1;
var k = "g";
var h = {};
h[k] = this;
console.log(h["g"].firstName);
// part
var firstName = 1;
var o = { g: this };
console.log(o["g"].firstName);
// part
var firstName = 1;
var a = [0, this];
console.log(a[1].firstName);
// part
var firstName = 1;
var a = [0, this];
console.log(a["1"].firstName);
// part
var firstName = 1;
function f(o) {
	return o.g.firstName;
}
var h = { g: this };
console.log(f(h));
// part
var firstName = 1;
function f(o) {
	return o.g.firstName;
}
console.log(f.call(null, { g: this }));
// part
var firstName = 1;
function f(o) {
	return o.g.firstName;
}
console.log(f.apply(null, [{ g: this }]));
// part
var firstName = 1;
var { ...r } = this;
console.log(r.firstName);
// part
var firstName = 1;
function read(first, second) {
	return second.firstName;
}
console.log(read.bind(null, 1)(this), read.bind(null, 1, this)());
// part
var firstName = 1;
console.log(new Object(this).firstName);
// part
var firstName = 1;
var method = "unused";
Object[method] = function () {};
console.log(Object.keys(this).includes("firstName"));
// part
var firstName = 1;
var method = "unused";
Reflect[method] = function () {};
console.log(Reflect.ownKeys(this).includes("firstName"));
// part
var firstName = 1;
if (!Object.keys) Object.keys = (value) => [value];
console.log(Object.keys(this).includes("firstName"));
// part
var firstName = 1;
if (!Object.assign) Object.assign = (target) => target;
console.log(Object.assign({}, this).firstName);
// part
var firstName = 1;
var native = JSON.stringify;
JSON.stringify = function (value, names) {
	return native(value, names);
};
console.log(JSON.stringify(this, ["firstName"]));
// part
var firstName = 1;
console.log(this.hasOwnProperty("firstName", 0));
// part
var firstName = 1;
console.log(this.hasOwnProperty.call(this, "firstName", 0));
// part
var firstName = 1;
console.log({}.hasOwnProperty.call(this, "firstName", 0, 1));
// part
var firstName = 1;
console.log(this.propertyIsEnumerable("firstName", 0));
// part
var firstName = 1;
console.log(Reflect.get(this, "firstName", 0, 1));
// part
var firstName = 1;
console.log(Reflect.get(this, "firstName", this));
// part
var firstName = 1;
var m = "m";
var o = {
	m: function () {
		return globalThis;
	}
};
console.log(o[m]().firstName);
// part
var firstName = 1;
var k = "k";
var o = {
	a: function () {
		return 0;
	},
	[k]: function () {
		return globalThis;
	}
};
console.log(o["k"]().firstName, o[k]().firstName);
// part
var firstName = 1;
var k = "k";
var l = "l";
var o = {};
o[k] = function () {
	return 0;
};
o[l] = function (value) {
	return value.firstName;
};
console.log(o.l(this));
// part
var firstName = 1;
var k = "k";
var o = {};
o[k] = function () {
	return function () {
		return 0;
	};
};
function f() {
	return o.m;
}
o.m = function () {
	return globalThis;
};
console.log(f()().firstName);
// part
var firstName = 1;
function f() {
	return this;
}
var c = "call";
console.log(f[c](null).firstName);
// part
var firstName = 1;
var o = { g: this };
var q = 1;
console.log((q ? o : o).g.firstName);
// part
var firstName = 1;
var o = { g: this };
console.log((o || 0).g.firstName, (0 || o).g.firstName);
// part
var firstName = 1;
var o;
console.log((o = { g: this }).g.firstName);
// part
var firstName = 1;
var o = { p: 0 };
console.log((o ? { g: this } : { h: this }).g.firstName);
// part
var firstName = 1;
function f() {
	return { g: this };
}
console.log((f?.()).g.firstName);
// part
var firstName = 1;
async function f() {
	console.log((await { g: this }).g.firstName);
}
f();
// part
var firstName = 1;
var list = [0, 0];
console.log([...list, this][2].firstName);
// part
var firstName = 1;
var o = { g: 1 };
console.log((0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (o))))))))))))))).g, this.firstName);
// part
var firstName = 1;
var h = { g: this };
console.log((0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || h.g)))))))))))).firstName);
// part
var firstName = 1;
function f() {
	return { g: this };
}
console.log((0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || f().g)))))))))))).firstName);
// part
var firstName = 1;
function f() {
	return (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || (0 || arguments[0])))))))))))).firstName;
}
console.log(f(this));
// part
var firstName = 1;
var f;
f = function () {
	return this;
};
console.log(f().firstName);
// part
var firstName = 1;
var f;
f = (value) => value.firstName;
console.log(f(this));
// part
var firstName = 1;
var f = function () {
	return 0;
};
f = function () {
	return { g: this };
};
console.log(f().g.firstName);
