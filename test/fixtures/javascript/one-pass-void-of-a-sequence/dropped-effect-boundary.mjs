var events=[];function mark(name){events.push(name);return name}
var a=void mark("a"),b=void mark("unread"),c=void mark("c");mark("boundary");console.log(a,c,events);