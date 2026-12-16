(()=>{let events=[];do{events.push(function(){for(let i=0;i<2;i++){if(i===0)continue;break}return 'continue'}());continue}while(false);console.log(events.join('|'));})()
