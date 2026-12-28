var a=1;try{+(0,delete(a=2));~(0,delete(a+=3));}finally{console.log("finally",a)}
