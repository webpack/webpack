"use strict";
(function(){
let jobs=[],seen=[];const f=m=>{m&&seen.push("bad");jobs.push(()=>seen.push(m));return seen.length};let a=f(false,(seen.push("arg1"),9)),b=f(false,(seen.push("arg2"),8));jobs.forEach(fn=>fn());globalThis.result=[a,b,seen];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));

})();
