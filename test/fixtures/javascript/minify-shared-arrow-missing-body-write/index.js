let seen=[];const mark=x=>(seen.push(x),x),f=(t,e,n)=>{n=t;return e||n};globalThis.result=[f(mark("a")),f(mark("b")),seen];
console.log(JSON.stringify(globalThis.result, (key, value) => typeof value === "number" ? Object.is(value, -0) ? "-0" : String(value) : value));
