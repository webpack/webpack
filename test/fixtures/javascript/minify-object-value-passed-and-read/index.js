// A value passed off an object stays there where another read reaches it.
var store = { a: 1, b: { c: 2 } };
const show = (value) => {
	value.c = 5;
	return JSON.stringify(value);
};
console.log(store.a, show(store.b), store.b.c + 1);
var once = { b: { c: 2 } };
console.log(show(once.b));
const local = () => {
	const held = { b: { c: 2 }, d: 1 };
	return [show(held.b), held.b.c, held.d].join();
};
console.log(local());
