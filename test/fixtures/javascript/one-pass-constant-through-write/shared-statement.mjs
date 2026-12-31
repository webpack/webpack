export function replay(a,b){console.log("S1"),console.log("S2");return `${a}${b}`;}
export let leftBoundary=0;
console.log("S1"),console.log("S2");
var read,other=(read=2);
console.log("R",other,read);
export let middleBoundary=0;
Reflect.apply(replay,null,[1,2]);
export let rightBoundary=0;
console.log("module",(function(){return this})()===void 0,(function(a){arguments[0]=2;return a===1})(1),leftBoundary,middleBoundary,rightBoundary);
