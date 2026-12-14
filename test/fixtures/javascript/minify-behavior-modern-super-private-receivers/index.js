const events = [];
const base = {
	get value() { events.push("get:" + this.tag); return this.data; },
	set value(value) { events.push("set:" + this.tag); this.data = value; },
	read() { return this.value; }
};
const object = {
	__proto__: base,
	tag: "object",
	data: 2,
	read() { return (() => super.read())(); },
	write(value) { (() => { super.value = value; })(); }
};
const other = { __proto__: base, tag: "other", data: 4 };
console.log(object.read(), object.read.call(other));
object.write.call(other, 6);
console.log(other.data, object.data, events.join("|"));
class Secret {
	#value = 7;
	read() { return () => this.#value; }
	has(value) { return #value in value; }
}
const secret = new Secret();
const read = secret.read();
console.log(read.call({}), secret.has(secret), secret.has({}), secret.has(new Proxy(secret, {})));
try { Secret.prototype.read.call({})() } catch (error) { console.log(error.name); }
