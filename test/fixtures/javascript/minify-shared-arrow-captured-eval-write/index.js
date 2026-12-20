const f=x=>()=>[eval("x=7"),x];const a=f(2),b=f(2);console.log(a().join(","),b().join(","));
