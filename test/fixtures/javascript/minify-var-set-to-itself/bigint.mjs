function sample(){value=2n;var value=value;return value;}
try{console.log(sample()+1);}catch(error){console.log("kind",error.name);}
