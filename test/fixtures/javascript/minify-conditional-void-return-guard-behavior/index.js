function execute(prefixValue, chooseValue, yesValue, noValue, throwAt, mutate) {
    var trace = [];
    function read(label, value) {
        trace.push(label);
        if (label === throwAt) throw new Error(label);
        if (label === "choose" && mutate) yesValue = true;
        return value;
    }
    function f() {
        if (read("prefix", prefixValue)) return;
        if (read("choose", chooseValue)) {
            if (read("yes", yesValue)) return;
        } else if (read("no", noValue)) return;
        trace.push("suffix1");
        if (throwAt === "suffix1") throw new Error("suffix1");
        trace.push("suffix2");
        if (throwAt === "suffix2") throw new Error("suffix2");
        return "done";
    }
    trace.push("frame:" + f.name + "/" + f.length);
    try {
        var result = f();
        trace.push("return:" + (result === undefined ? "undefined" : result));
    } catch (error) {
        trace.push("throw:" + error.message);
    }
    return trace.join(",");
}
function check(label, prefix, choose, yes, no, throwAt, mutate, expected) {
    var actual = execute(prefix, choose, yes, no, throwAt, mutate);
    if (actual !== "frame:f/0," + expected) {
        throw new Error(label + ": " + actual);
    }
}
check("prefix return", true, true, false, false, "choose", false,
    "prefix,return:undefined");
check("yes return", false, true, true, false, "no", false,
    "prefix,choose,yes,return:undefined");
check("yes fallthrough", false, true, false, true, "no", false,
    "prefix,choose,yes,suffix1,suffix2,return:done");
check("no return", false, false, true, true, "yes", false,
    "prefix,choose,no,return:undefined");
check("no fallthrough", false, false, true, false, "yes", false,
    "prefix,choose,no,suffix1,suffix2,return:done");
check("prefix throw", false, true, false, false, "prefix", false,
    "prefix,throw:prefix");
check("choose throw", false, true, false, false, "choose", false,
    "prefix,choose,throw:choose");
check("yes throw", false, true, false, false, "yes", false,
    "prefix,choose,yes,throw:yes");
check("no throw", false, false, false, false, "no", false,
    "prefix,choose,no,throw:no");
check("suffix1 throw", false, true, false, false, "suffix1", false,
    "prefix,choose,yes,suffix1,throw:suffix1");
check("suffix2 throw", false, true, false, false, "suffix2", false,
    "prefix,choose,yes,suffix1,suffix2,throw:suffix2");
check("mutation during selector", false, true, false, false, "no", true,
    "prefix,choose,yes,return:undefined");
var truthy = {
    valueOf: function () { throw new Error("unexpected valueOf"); },
    toString: function () { throw new Error("unexpected toString"); }
};
check("selector ToBoolean", false, truthy, false, true, "no", false,
    "prefix,choose,yes,suffix1,suffix2,return:done");
check("yes ToBoolean", false, true, truthy, false, "no", false,
    "prefix,choose,yes,return:undefined");
check("no ToBoolean", false, false, false, truthy, "yes", false,
    "prefix,choose,no,return:undefined");
function directEval() {
    var trace = [];
    if (eval('(trace.push("choose"),false)')) {
        if (eval('(trace.push("yes"),true)')) return;
    } else if (eval('(trace.push("no"),arguments.length)')) return;
    trace.push("suffix");
    return trace.join(",");
}
if (directEval() !== "choose,no,suffix") throw new Error("direct eval frame");
console.log("PASS:16");
