var events=[];function mark(name){events.push(name);return name}
var a=void mark("a"),b,c=void mark("c"),d;mark("boundary");console.log(a,b,c,d,events);