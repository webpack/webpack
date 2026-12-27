function k(e){let a=e;try{throw {get message(){console.log("get");return "authored"}}}catch(e){return a+":"+e.message}}result=k(1);
