const id=x=>x;console.log(Object.is(id(x=>x*1)(-0),-0));try{id(x=>x+1)(1n)}catch(e){console.log(e.name)}
