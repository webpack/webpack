class Outer {
	#Base = Object;
	method() {
		declare class A extends this.#Base {}
		declare class B extends this?.#Base {}
		declare class C extends new.target {}
		declare class D extends new new.target() {}
		declare class E extends class implements Shape {} {}
		declare class F extends new class X extends Y {}() {}
		return this.#Base;
	}
}
const after = new Outer();
