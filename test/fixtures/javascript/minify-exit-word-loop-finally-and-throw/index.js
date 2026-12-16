(()=>{let events=[];try{do{try{events.push('body');continue}finally{events.push('finally');throw Error('boom')}}while(false)}catch(e){events.push(e.message)}console.log(events.join('|'));})()
