export function probe(handler){try{handler(function(){for(;;)break})}catch(error){console.log(error.message)}}
