var events=[];outer:for(let i=0;i<3;i++){if(i===1){events.push("skip");continue outer}for(let j=0;j<2;j++){if(j===1){events.push("inner");continue}events.push(i+":"+j)}}console.log(events.join());
