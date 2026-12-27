function probe(handler){try{handler(function(){var x=123;var z=0;z=x&&(z=2);console.log(z);return z})}catch(error){console.log(error.message)}}probe(null);
