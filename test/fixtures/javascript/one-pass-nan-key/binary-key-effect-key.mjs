var events=[];var object={NaN:4};function key(){events.push("key");return 0}console.log(object[key()/0],events.join("|"));
