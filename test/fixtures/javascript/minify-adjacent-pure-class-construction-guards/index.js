const trace = [];
class Readable { #used = 1; method() { return eval("this.#used"); } }
new Readable;
console.log(new Readable().method());
class Active { constructor() { trace.push("constructor"); } }
new Active;
class Defaulted { constructor(value = trace.push("default")) {} }
new Defaulted;
class Field { value = trace.push("field"); }
new Field;
class Arguments { #used = 1; method() { return eval("this.#used"); } }
new Arguments(trace.push("argument"));
class Changed {}
Changed = class { constructor() { trace.push("changed"); } };
new Changed;
try { new Later; } catch (error) { trace.push(error.name); }
class Later {}
try { class Heritage extends [void 0][0] {}; new Heritage; } catch (error) { trace.push(error.name); }
try { class Primitive extends 1 {}; new Primitive; } catch (error) { trace.push(error.name); }
const key = { [Symbol.toPrimitive]() { trace.push("key"); return "prototype"; } };
try { class StaticKey { static [key]() {} }; new StaticKey; } catch (error) { trace.push(error.name); }
class InstanceKey { [key]() {} }
new InstanceKey;
console.log(trace.join(","));
