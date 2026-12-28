// declaration owner ordinary
var events=[];function mark(name){events.push(name);return name}
var a=void mark("a"),/* storage ordinary */b=void mark("b");mark("boundary");console.log(a,b,events);