var a=1,b=2;switch(a){case a:var b;break;case b:break}console.log(a,b);
function f(x){var y=x;var y;return y}handler(function(first,second,third,fourth,fifth,sixth,seventh,eighth){console.log(first,second,third,fourth,fifth,sixth,seventh,eighth,f(1))});console.log(f(2));
