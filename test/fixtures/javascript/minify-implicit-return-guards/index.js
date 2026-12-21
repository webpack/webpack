var trace = [];
function mark(value) { trace.push(value); return value; }
function sequence(undefined, first, second) {
 if ((mark("a"), first)) return mark("b"), 1;
 if ((mark("c"), second)) return mark("d"), 2;
}
function discarded(first) {
 if (first) return "first";
 if (!first) return void mark("discarded");
}
function guarded(first, second) {
 if (first) return 1;
 if (second) return 2;
 try { throw "tail"; } finally { mark("finally"); }
}
function commented(first, second) {
 /*! retained guard */
 if (first) return 1;
 if (second) return 2;
}
function* generator(first, second) {
 if (first) return yield 1;
 if (second) return yield 2;
}
async function asynchronous(first, second) {
 if (first) return 1;
 if (second) return 2;
}
function directEval(undefined, first, second) {
 if (first) return eval("typeof undefined");
 if (second) return eval("arguments[0]");
}
for (var first of [false, true]) {
 for (var second of [false, true]) {
  console.log(sequence(99, first, second));
		console.log(directEval(99, first, second));
  console.log(discarded(first));
  console.log(commented(first, second));
  console.log(JSON.stringify(Array.from(generator(first, second))));
  try { console.log(guarded(first, second)); } catch (error) { console.log(error); }
 }
}
console.log(trace.join(","));
