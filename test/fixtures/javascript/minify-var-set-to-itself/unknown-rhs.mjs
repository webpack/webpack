var effects=[];
function load(){effects.push("load");return 2;}
function sample(){value=load();var value=value;return value;}
console.log(sample(),effects.join("|"));
