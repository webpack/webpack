let calls = 0;
function argument() { calls++; return 2; }
const object = {
	value: 5,
	method(other) { "use strict"; return this === undefined ? "detached" : this.value + other; }
};
const absent = null;
console.log(absent?.method(argument()), absent?.[argument()], calls);
console.log(object?.method(argument()), object.method?.(argument()), (object?.method)(argument()), calls);
console.log((0, object?.method)(argument()), calls);
console.log(object.missing?.(argument()), calls);
console.log(delete absent?.[argument()], calls);
console.log(delete object?.[calls++], calls, object.value);
let getterCalls = 0;
const holder = { get method() { getterCalls++; return object.method; }, value: 8 };
console.log(holder.method?.(argument()), getterCalls, calls);
