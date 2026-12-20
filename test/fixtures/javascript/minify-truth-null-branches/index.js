var seen=[];function f(a){var b=3;if(a?null:b+=4)seen.push("body");return b}console.log(JSON.stringify([f(true),f(false),seen]));
