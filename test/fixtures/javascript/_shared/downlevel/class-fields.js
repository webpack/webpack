const log = []; const note = (x) => { log.push(x); return x; };
class Base { a = note("a"); [note("key")] = 1; static s = note("static"); arrow = () => this.a; static { this.block = this.s + "block"; note("block"); } }
class Child extends Base { b = this.a + "b"; a = undefined; constructor(x) { note("before"); super(); note("after"); this.x = x; } }
const child = new Child(5); console.log(Object.keys(child).join(), child.b, child.a, child.arrow.call(null), Base.block, log.join());
class Setter { set v(x) { log.push("setter"); } } class Defines extends Setter { v = 1; } console.log(Object.keys(new Defines()).join(), Child.s);
