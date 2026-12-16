// prefix-name-instance-field
(function () {
let result;
var prefix=1;prefix++;let C;C=class{field=typeof C;constructor(a){this.x=a}};result=[prefix,C.name,new C(3).x,new C(4).field];
console.log(JSON.stringify(result));
})();

// heritage-tdz
(function () {
let result;
var seen=[];let C;C=class extends (seen.push(typeof C),Object){};result=[seen,C.name];
console.log(JSON.stringify(result));
})();

// computed-key-tdz
(function () {
let result;
var seen=[];let C;C=class{[(seen.push(typeof C),"method")](){}};result=[seen,C.name];
console.log(JSON.stringify(result));
})();

// static-field-tdz
(function () {
let result;
let C;C=class{static observed=typeof C};result=[C.name,C.observed];
console.log(JSON.stringify(result));
})();

// static-block-tdz
(function () {
let result;
var seen=[];let C;C=class{static{seen.push(typeof C)}};result=[seen,C.name];
console.log(JSON.stringify(result));
})();

// throws-identifiers-calls-literal
(function () {
let result;
var seen=[];try{let C;C=+1n}catch(e){seen.push(e.name)}function f(){function read(){return typeof C}let C;C=read();return C}seen.push(f());let plain;plain={a:4};result=[seen,plain.a];
console.log(JSON.stringify(result));
})();

// comments-and-shadow
(function () {
let result;
var seen=[];let C;{let C;/*! keep declaration */C=class{};seen.push(C.name)}/*! before outer */C=class{};result=[seen,C.name];
console.log(JSON.stringify(result));
})();

// prefix-branch-counts
(function () {
let result;
var seen=[];function f(flag){if(flag)seen.push("prefix");let C;C=class{constructor(x){this.x=x}};seen.push(C.name);return new C(4).x}result=[f(true),f(false),seen];
console.log(JSON.stringify(result));
})();
