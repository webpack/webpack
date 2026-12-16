let events=[];let i={valueOf(){events.push('valueOf');return 1}};switch(true){case i==3:events.push('bad');break;case i==1:events.push('match')}console.log(events.join('|'));
