export function probe(handler){try{handler(function(){for(;;){break;continue;}})}catch(error){console.log(error.message)}}
