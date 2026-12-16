(function () {
    var result;
    var seen=[];function getFn(){seen.push(this===o,getFn.caller===foo);return detached}function detached(){"use strict";return this===undefined}var o={};Object.defineProperty(o,"f",{get:getFn});function foo(){let t;return(t=o.f)==null?void 0:t()}result=[foo(),seen];
    console.log(JSON.stringify(result));
})();

(function () {
    var result;
    function callee(){return callee.caller===foo}var o={f:callee};function foo(){let t;return(t=o.f)==null?void 0:t()}result=foo();
    console.log(JSON.stringify(result));
})();

(function () {
    var result;
    var seen=[];var o={get f(){seen.push("get");return null}};function foo(){let t;return(t=o.f)==null?void 0:t(seen.push("arg"))}result=[foo(),seen];
    console.log(JSON.stringify(result));
})();

(function () {
    var result;
    var seen=[];var o={get f(){seen.push("get");throw Error("boom")}};function foo(){let t;return(t=o.f)==null?void 0:t()}try{foo()}catch(e){result=[e instanceof Error,e.message,seen]}
    console.log(JSON.stringify(result));
})();

(function () {
    var result;
    function foo(o){let t;let a=(t=o.f)==null?void 0:t();return[a,t===o.f]}result=foo({f(){return 3}});
    console.log(JSON.stringify(result));
})();

(function () {
    var result;
    function foo(a,b){var t;return[(t=a.f)==null?void 0:t(),(t=b.f)==null?void 0:t()]}result=foo({f(){return 1}},{f(){return 2}});
    console.log(JSON.stringify(result));
})();

(function () {
    var result;
    var o={f(){return 4}};function foo(t){let a=(t=o.f)==null?void 0:t();return[a,arguments[0]===o.f]}result=foo(1);
    console.log(JSON.stringify(result));
})();

(function () {
    var result;
    var seen=[];var o={get mode(){seen.push(this===o);return "x"}};function component(){seen.push(component.caller===reader);return o}function reader(){var t;return((t=component())==null?void 0:t.mode)==="x"}result=[reader(),seen];
    console.log(JSON.stringify(result));
})();
