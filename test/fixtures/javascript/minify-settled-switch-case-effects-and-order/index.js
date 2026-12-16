let events=[],i=1;switch(true){case(events.push('first'),i===1):events.push('match');break;case(events.push('later'),true):events.push('bad')}console.log(events.join('|'));
