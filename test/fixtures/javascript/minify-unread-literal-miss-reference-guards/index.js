console.log(({a:g(),c:h()}.b));
Object.defineProperty(Object.prototype,"b",{configurable:true,get:function(){console.log("getter");return 2}});x,void({a:g()}.b);delete Object.prototype.b;
try{({a:g()}.b)()}catch(e){console.log(e.name)}
try{({a:g()}.b)`tag`}catch(e){console.log(e.name)}
console.log(delete({a:g()}.b));
