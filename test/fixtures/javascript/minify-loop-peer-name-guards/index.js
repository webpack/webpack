var callbacks=[];
function empty(input){for(var peer of input){}for(let first of input){}for(const second of input){}}
function readPeer(input){for(var peer of input){}for(let first of input){}return peer}
function captures(input){for(var peer of input){}for(let first of input){callbacks.push(()=>first)}}
function distinct(input,other){for(var peer of input){}for(let first of other){}}
function pinned(input){for(var peer of input){}for(let first of input){}return eval("peer")}
empty([1,2]);console.log("peer",readPeer([1,2]));captures([3,4]);console.log("captures",callbacks[0](),callbacks[1]());distinct([1],[2]);console.log("eval",pinned([5,6]));
