const id=x=>x;function tick(x){console.log("tick",x);return x}console.log(id(x=>x+1,tick("extra"))(tick(1)));
