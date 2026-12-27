function probe(handler){try{handler(function(){var value;console.log([value=2,value])})}catch(error){console.log(error.message)}}probe(null);
