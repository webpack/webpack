function run(a){if(delete(a+=1));else console.log("never");console.log(a);throw Error("authored delete result")}try{run(1)}catch(error){console.log("authored",error.name,error.message)}
