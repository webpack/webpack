var object={NaN:3};console.log(object[0/0]);try{throw Error("authored computed message")}catch(error){console.log(error.message)}
