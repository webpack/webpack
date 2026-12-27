function probe(handler){try{handler(function(){for(var index=0;index<2;index++);})}catch(error){console.log(error.message)}}probe(null);
