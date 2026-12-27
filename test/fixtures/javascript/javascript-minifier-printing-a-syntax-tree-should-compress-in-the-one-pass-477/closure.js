var slots=[];for(let i=0;i<3;i++){if(i===1){slots.push(()=>i);continue}let copy=i;slots.push(()=>copy)}console.log(slots.map(function(fn){return fn()}).join());
