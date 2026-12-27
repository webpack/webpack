function probe(handler){try{handler(function(){var value;console.log((value=3,value+value))})}catch(error){console.log(error.message)}}probe(null);
