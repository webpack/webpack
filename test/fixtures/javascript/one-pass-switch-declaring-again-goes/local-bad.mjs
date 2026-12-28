var a=1,b=2;switch(a){case a:var b;break;case b:break}console.log(a,b);
function f(x){var y=x;var y;return y}var bad=globalThis.bad;bad();console.log(f(1),f(2));
