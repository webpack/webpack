function sample(){value=2;var value=value;return function(){value=3;return value;};}
var callback=sample();console.log(callback(),callback());
