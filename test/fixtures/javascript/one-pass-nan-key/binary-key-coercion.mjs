var events=[];var object={x:4};var key={ [Symbol.toPrimitive](){events.push("key");return "x"} };console.log(object[key+""],events.join("|"));
