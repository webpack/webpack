export function probe(handler){try{handler(function(events){for(let index=0;index<4;index++)index&1?events.push(index):events.push(-index)})}catch(error){console.log(error.name,error.message)}}
