function run(a){if(delete(a+=Symbol("rhs")));else console.log("never");console.log(a)}try{run(1)}catch(error){console.log("caught",error.name)}
