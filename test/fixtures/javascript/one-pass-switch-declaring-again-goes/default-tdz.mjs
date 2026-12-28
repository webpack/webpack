var a=1,b=2;switch(a){case a:var b;break;case b:break}console.log(a,b);
function f(x=z,z=1){var y=x;var y;return y}try{console.log(f())}catch(error){console.log(error.message)}
