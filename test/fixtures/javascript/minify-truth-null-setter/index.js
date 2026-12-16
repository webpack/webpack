var seen=[],object={get value(){seen.push("get");return 2},set value(v){seen.push("set:"+v)}};if(false?null:object.value+=3)seen.push("body");console.log(JSON.stringify(seen));
