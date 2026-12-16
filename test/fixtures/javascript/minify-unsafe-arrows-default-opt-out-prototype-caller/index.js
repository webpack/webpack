function inspect(){var f=inspect.caller;return typeof f.prototype+":"+f.arguments[0]}var f=function(x){return inspect()},C=function(){};console.log(f(7),new C() instanceof C)
