var events=[];function yes(i){events.push("yes"+i)}try{for(let i=0;i<2;i++){if(i===0){yes(i);continue}let unused=handler(i)}}catch(error){console.log(events.join(),error.message)}
