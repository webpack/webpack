function lexical() {
 return { m: () => arguments.length }.m();
}
console.log("lexical", lexical(1, 2));
console.log("supplied", { m(value = arguments.length) { return value; } }.m(9));
console.log("spread", { m() { return arguments.length; } }.m(...[1, 2]));
try { console.log({ m(arguments) { return arguments.length; } }.m()); }
catch (error) { console.log("shadow", error.name); }
try { console.log({ m(arguments = arguments.length) { return arguments; } }.m()); }
catch (error) { console.log("default shadow", error.name); }
console.log("getter", { get m() {
 console.log("get method");
 return function () { return arguments.length; };
} }.m());
console.log("properties", { extra: console.log("extra"), m() { return arguments.length; } }.m());
console.log("key", { [(console.log("computed"), "m")]() { return arguments.length; } }.m());
console.log("default effect", { m(value = (console.log("default"), arguments.length)) { return value; } }.m());
console.log("write", { m() { arguments.length = 4; return arguments.length; } }.m());
console.log("delete", { m() { delete arguments.length; return arguments.length; } }.m());
console.log("async", { async m() { return arguments.length; } }.m() instanceof Promise);
console.log("generator", { *m() { return arguments.length; } }.m().next().value);
console.log("other return", { m(value = arguments.length) { return value + 1; } }.m());
try { new ({ m() { return arguments.length; } }).m(); }
catch (error) { console.log("new", error.name); }
try { console.log({ other() { return arguments.length; } }.m()); }
catch (error) { console.log("other key", error.name); }
try { console.log({ "other name"() { return arguments.length; } }.m()); }
catch (error) { console.log("literal key", error.name); }
