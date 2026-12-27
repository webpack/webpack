var events=[];function yes(i){events.push("yes"+i)}function no(i){events.push("no"+i)}for(let i=0;i<4;i++){if(i&1){yes(i);continue}let unused=no(i)}console.log(events.join());
