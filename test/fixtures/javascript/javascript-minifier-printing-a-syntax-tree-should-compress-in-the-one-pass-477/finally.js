var events=[];for(let i=0;i<3;i++){if(i===1){events.push("skip");continue}try{let unused=events.push("body"+i)}finally{events.push("finally"+i)}}console.log(events.join());
