var object={2:"two"};console.log(object[1n+1n]);try{console.log(object[1n+1])}catch(error){console.log(error.name)}
