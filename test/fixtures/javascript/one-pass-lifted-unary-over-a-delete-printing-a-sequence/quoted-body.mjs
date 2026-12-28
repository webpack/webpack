try{let handler=null;handler(function(){var a=1;
+(0,delete(a=2));
~(0,delete(a+=3));
console.log(a);
})}catch(error){console.log("body",error.name,error.message)}
