var events = [];
var receiver = {
 label: "receiver",
 get action() {
  events.push("get");
  return function(value) {
   events.push(this.label + value);
   if (value === -2) throw new Error("authored receiver");
  };
 }
};
function test(value) { events.push("test" + value); return value & 1; }
try {
 for(let index=0;index<4;index++) {
  if(test(index)) { receiver.action(index); continue; }
  let unused=receiver.action(-index);
 }
} catch(error) { console.log(error.name,error.message); }
console.log(events.join());
