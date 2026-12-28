var a=1,b=2;switch(a){case a:var b;break;case b:break}console.log(a,b);
function f(x){var y=x;var y;return y}var object={get call(){console.log("get");return function(){console.log(this===object)}}};object.call();console.log(f(1),f(2));
