var effects=[];
function mark(){effects.push("default");return 1;}
function sample(argument=mark()){value=2;var value=value;return value;}
console.log(sample(),effects.join("|"));
