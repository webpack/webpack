var seen=[],object={get value(){seen.push("get");return null}},a;(a=object.value)!=null||seen.push("fallback");console.log(JSON.stringify([a,seen]));
