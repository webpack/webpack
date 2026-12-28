var effects=[];
function mark(){effects.push("middle");}
function sample(){value=2;mark();var value=value;return value;}
console.log(sample(),effects.join("|"));
