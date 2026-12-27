export function probe(handler){try{handler(function(){console.log("matched")})}catch(error){console.log(error.message)}}
