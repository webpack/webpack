var events=[];function mark(name){events.push(name);return name}
var a=void mark("a"),b=mark("alias"),c=void mark("c");mark("boundary");console.log(a,b,c,events);