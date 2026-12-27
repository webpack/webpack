function handler(value){console.log(value.toString());return value(1)}result=handler(function k(e){let a=e;try{throw 2}catch(e){return a}});
