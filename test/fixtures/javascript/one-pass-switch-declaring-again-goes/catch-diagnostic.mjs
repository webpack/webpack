var a=1,b=2;switch(a){case a:var b;break;case b:break}console.log(a,b);
function f(x){var y=x;var y;return y}try{noncallable(function(first,second,third,fourth,fifth,sixth,seventh,eighth){return f(first)+second+third+fourth+fifth+sixth+seventh+eighth})}catch(error){console.log(error.message)}console.log(f(1),f(2));
