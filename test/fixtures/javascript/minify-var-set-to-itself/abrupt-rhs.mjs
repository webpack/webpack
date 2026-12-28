function fail(){throw new Error("authored-rhs");}
function sample(){value=fail();var value=value;return value;}
try{sample();}catch(error){console.log("caught",error.name,error.message);}
