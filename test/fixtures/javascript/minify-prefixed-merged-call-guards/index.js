// assigned-callee-before-read
(function () {
let result;
var seen=[];function f(a,b){let w=x=>(seen.push("old"),x);return ((w=x=>(seen.push("new"),x)),a)?w(b):w(1)}result=[f(true,7),f(false,7),seen];
console.log(JSON.stringify(result));
})();

// prefix-throws-first
(function () {
let result;
var seen=[];function f(a,b){const w=x=>(seen.push("old"),x);return ((w=x=>(seen.push("new"),x)),a)?w(b):w(1)}try{f(true,7)}catch(e){seen.push(e.name)}result=seen;
console.log(JSON.stringify(result));
})();

// residual-getter-rebinds
(function () {
let result;
var seen=[];function f(a,b){let w=x=>["old",x],o={get test(){seen.push("get");w=x=>["last",x];return a}};return ((w=x=>["new",x]),o.test)?w(b):w(1)}result=[f(true,7),f(false,7),seen];
console.log(JSON.stringify(result));
})();

// member-callee-getter-optional
(function () {
let result;
var seen=[];function f(a,b){let o;return ((o={get call(){seen.push("get");return function(x){return [this===o,x]}}}),a)?o.call?.(b):o.call?.(1)}result=[f(true,7),f(false,7),seen];
console.log(JSON.stringify(result));
})();

// earlier-argument-effects
(function () {
let result;
var seen=[];function f(a,b){let w;function side(){seen.push("arg");return 4}return ((w=(x,y)=>[x,y]),a)?w(side(),b):w(side(),1)}result=[f(true,7),f(false,7),seen];
console.log(JSON.stringify(result));
})();

// spread-iterator-order
(function () {
let result;
var seen=[];function f(a,b){let w;const xs={*[Symbol.iterator](){seen.push("spread");w=x=>["last",x];yield b}};return ((w=x=>["new",x]),a)?w(...xs):w(...[1])}result=[f(true,7),f(false,7),seen];
console.log(JSON.stringify(result));
})();

// eval-pinned-local
(function () {
let result;
var seen=[];function f(a,b){let w=x=>["old",x];eval("");return ((w=x=>["new",x]),a)?w(b):w(1)}result=[f(true,7),f(false,7),seen];
console.log(JSON.stringify(result));
})();

// retained-edge-comments
(function () {
let result;
var seen=[];function f(a,b){let w=x=>["old",x];return ((/*! prefix */w=x=>["new",x]),/*! test */a)?w(b):w(1)}result=[f(true,7),f(false,7),seen];
console.log(JSON.stringify(result));
})();
