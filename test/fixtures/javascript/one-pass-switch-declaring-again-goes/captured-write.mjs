var a=1,b=2;switch(a){case a:var b;break;case b:break}console.log(a,b);
function f(x){var y=x;function g(){x=7}g();var y;return y}console.log(f(1),f(2));
