var seen=[];function check(value){var a;(a=value)!==null&&a!==void 0||seen.push("fallback");seen.push(a===value)}check(null);check(void 0);check(0);console.log(JSON.stringify(seen));
