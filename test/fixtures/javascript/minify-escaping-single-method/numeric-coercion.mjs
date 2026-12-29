function make(){return{value(a,b){return a+b}}}console.log(make().value({valueOf(){record("coerce");return 1}},2));
