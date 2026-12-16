(()=>{let events=[];for(let flag of[true,false]){do{events.push('head');if(flag)break;events.push('tail')}while(false)}console.log(events.join('|'));})()
