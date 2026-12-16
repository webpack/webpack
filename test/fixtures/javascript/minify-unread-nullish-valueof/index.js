var seen=[],object={valueOf(){seen.push("must not coerce");return null}},a;(a=object)!=null||seen.push("fallback");console.log(JSON.stringify([a===object,seen]));
