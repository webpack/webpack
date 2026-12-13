function check(Class) {
	console.log(new Class().next().constructor === Class);
}
class Foo {
	next() {
		return new Foo();
	}
}
check(Foo);
