var effects=[];
function sample(){value={get valueOf(){effects.push("get");return function(){effects.push("convert");return 2;};}};var value=value;return value;}
console.log(+sample(),effects.join("|"));
