var seen=[],a={valueOf(){seen.push("valueOf");return -1}},b=2;if(~a?null:b+=3)seen.push("body");console.log(JSON.stringify([b,seen]));
