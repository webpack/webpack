function first(){return {value(a,b){return a+b}}}function second(){return {value(a,b){return a-b}}}console.log("custom",first().value(1,2),second().value(5,3));
