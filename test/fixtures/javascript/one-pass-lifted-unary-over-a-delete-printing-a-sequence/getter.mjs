var a=1,events=[];var object={get value(){events.push("get");return 2}};+(0,delete(a=object.value));~(0,delete(a+=3));console.log(a,events.join());
