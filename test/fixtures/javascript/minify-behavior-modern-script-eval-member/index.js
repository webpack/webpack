// A module parse refuses this HTML comment, so the file stays a script.
<!--
var value = 1;
console.log(this.eval("value"), globalThis.eval("value"));
console.log(Reflect.has(globalThis, "value"), Object.getOwnPropertyDescriptor(this, "value").value);
let lexicalValue = 1;
var body = "return lexicalValue";
console.log(Function(body)());
var café = 2;
console.log(Function("return café")());
