var a=1;var object={get value(){throw {name:"Authored",get message(){console.log("message getter");return "authored text"}}}};+(0,delete(a=object.value));~(0,delete(a+=3));console.log(a);
