function f(Number,x){return Number(x)}console.log(f(x=>'shadow:'+x,2));Number=function(x){return 'patch:'+x};var x=2;console.log(Number(x))
