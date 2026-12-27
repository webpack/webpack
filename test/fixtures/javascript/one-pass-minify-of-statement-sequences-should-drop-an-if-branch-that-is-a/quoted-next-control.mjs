export function probe(handler){try{handler(function(){})}catch(error){console.log(error.message)}}
