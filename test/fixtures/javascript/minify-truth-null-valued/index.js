var seen=[];function f(a){var b=3;return a?null:b+=4}console.log(JSON.stringify([f(true)===null,f(false),seen]));
