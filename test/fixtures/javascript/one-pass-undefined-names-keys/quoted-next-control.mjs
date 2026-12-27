export function probe(handler){try{handler(function(){console.log(["undefined"])})}catch(error){console.log(error.message)}}
