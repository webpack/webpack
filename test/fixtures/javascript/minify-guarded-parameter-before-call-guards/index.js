const trace = [];
const receiver = {
 get accept() {
  trace.push("getter");
  return function(value) { trace.push(value); };
 }
};
function run(flag, output = "default") {
 if (flag === "b") { output = "changed"; }
 receiver.accept(output);
}
run("a"); run("b");
function dynamic(flag, output = "default") {
 if (flag === "b") { output = trace.push("assignment"); }
 receiver.accept(output);
}
dynamic("b");
function extra(flag, output = "default") {
 trace.push("before");
 if (flag === "b") { output = "changed"; }
 receiver.accept(output);
}
extra("b");
function argumentsRead(flag, output = "default") {
 if (flag === "b") { output = "changed"; }
 receiver.accept([output, arguments[1]].join(":"));
}
argumentsRead("b", "argument");
console.log(trace.join(","));
