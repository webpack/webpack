globalThis.f=function(value){return value*((n=>n+1)(1)-1)};for(const value of[2,1n])try{console.log(globalThis.f(value))}catch(error){console.log(error.name,error.message)}
