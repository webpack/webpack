var events=[];function mark(name){events.push(name);return name}
function read(){return a}var a=void mark("a"),b=void mark("b");console.log(read(),b,events);