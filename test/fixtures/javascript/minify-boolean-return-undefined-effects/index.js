var events=[];
function f(x){return x ? true : void events.push("false");}
for(var x of [0,1,{},false])console.log(f(x));
console.log(events.join("|"));
