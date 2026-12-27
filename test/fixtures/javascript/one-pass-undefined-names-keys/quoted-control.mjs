export function probe(handler){try{handler(function(){console.log(function(){return["undefined"]}())})}catch(error){console.log(error.message)}}
