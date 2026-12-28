var object={x:4};var key={valueOf(){throw new TypeError("computed_key:custom31")}};try{console.log(object[key+1])}catch(error){console.log(error.name,error.message)}
