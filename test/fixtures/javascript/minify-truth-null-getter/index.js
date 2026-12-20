var seen=[],object={get value(){seen.push("get");return 0}},b=2;if(object.value?null:b+=3)seen.push("body");console.log(JSON.stringify([b,seen]));
