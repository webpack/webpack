function probe(handler){try{handler(function(){for(var index=0;index<2;index++)continue})}catch(error){console.log(error.message)}}probe(null);
