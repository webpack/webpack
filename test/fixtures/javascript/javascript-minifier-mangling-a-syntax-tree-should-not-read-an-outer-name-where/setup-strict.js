"use strict";
globalThis.result=0;globalThis.unknown=7;globalThis.b=3;globalThis.contextValue=1;globalThis.noncallable=0;
console.log("strict",(function(){return this})()===void 0,(function(a){a=2;return arguments[0]})(1)===1);
