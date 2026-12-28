var count=0;var object={get NaN(){console.log("get");return ++count}};console.log(object[0/0],object[0/0],count);
