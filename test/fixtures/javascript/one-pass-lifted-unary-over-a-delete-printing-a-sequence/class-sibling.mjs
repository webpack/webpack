var a=1;
+(0,delete(a=2));
~(0,delete(a+=3));
console.log(a);
let config=3;try{let handler=0;handler(class{method(p,q,r,s,t,u,v,w){console.log(config,p,q,r,s,t,u,v,w)}})}catch(error){console.log("class",error.name,error.message)}
