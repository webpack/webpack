const callbacks = {};
callbacks.sloppy = function(a, b, c) {};
callbacks.strict = function(a, b, c) { "use strict"; };
callbacks.used = function(a, b, c) { return [a, b, c].join(":"); };
callbacks.arguments = function(a, b, c) { return arguments[0]; };
callbacks.defaults = function(a, b = 1, c) {};
callbacks.arrow = (a, b, c) => {};
callbacks.method = { run(a, b, c) {} }.run;
callbacks.async = async function(a, b, c) {};
callbacks.generator = function*(a, b, c) {};
for (const key of Object.keys(callbacks)) {
  const fn = callbacks[key];
  let constructible = true;
  try { Reflect.construct(function() {}, [], fn); } catch (error) { constructible = false; }
  console.log(key, fn.length, constructible, Object.prototype.hasOwnProperty.call(fn, "prototype"));
}
console.log(callbacks.used(1, 2, 3), callbacks.arguments(4, 5, 6));
Object.defineProperty(callbacks, "saved", { set(value) {
  console.log(value.length, Object.getPrototypeOf(new value()) === value.prototype);
}});
callbacks.saved = function(a, b, c) {};
