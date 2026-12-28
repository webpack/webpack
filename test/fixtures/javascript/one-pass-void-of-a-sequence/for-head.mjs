var events=[];function mark(name){events.push(name);return name}
for(var a=void mark("a"),b=void mark("b");;){console.log(a,b,events);break}