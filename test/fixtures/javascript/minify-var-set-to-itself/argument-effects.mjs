var effects=[];
function mark(value){effects.push("arg:"+value);return value;}
function sample(){ value=2; var value=value; return value; }
console.log(sample(mark(1),mark(2)),effects.join("|"));
