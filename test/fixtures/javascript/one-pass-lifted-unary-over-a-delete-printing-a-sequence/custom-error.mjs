var a=1;var object={get value(){console.log("get");throw new Error("authored value")}};+(0,delete(a=object.value));~(0,delete(a+=3));console.log(a);
