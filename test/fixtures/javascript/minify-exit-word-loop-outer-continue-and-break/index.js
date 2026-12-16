(()=>{let events=[];outer:for(let i=0;i<3;i++){do{events.push('body'+i);if(i===0)continue outer;break outer}while(false);events.push('bad')}console.log(events.join('|'));})()
