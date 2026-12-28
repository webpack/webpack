var events=[];function mark(name){events.push(name);return name}
var a=void mark("a"),b=void mark("b");eval("console.log(a,b,events)");