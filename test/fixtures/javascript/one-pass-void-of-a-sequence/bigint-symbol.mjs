var events=[];function mark(name){events.push(name);return name}
var x=1n;var a=void(x+=2n),b=void(Symbol("b")),c=void mark("c");console.log(a,b,c,String(x),events);