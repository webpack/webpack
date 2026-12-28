function sample(){value=2;let value=value;return value;}
try{sample();}catch(error){console.log("caught",error.name,error.message);}
