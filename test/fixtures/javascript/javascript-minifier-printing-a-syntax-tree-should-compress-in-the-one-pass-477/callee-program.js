var events=[];
var receiver={label:"receiver",get action(){events.push("get");return function(value){try{events.push(value*1)}catch(error){events.push(error.name+":"+error.message)}events.push(this.label)}}};
function test(index){events.push("test"+index);return index&1}
for(let index=0;index<4;index++){if(test(index)){receiver.action(Symbol());continue}let unused=receiver.action(2n)}
console.log(events.join());
