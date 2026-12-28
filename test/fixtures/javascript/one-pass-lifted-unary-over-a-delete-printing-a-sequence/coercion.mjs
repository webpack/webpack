var a=1,events=[];var object={valueOf(){events.push("convert");return 2}};+(0,delete(a+=object));~(0,delete(a+=3));console.log(a,events.join());
