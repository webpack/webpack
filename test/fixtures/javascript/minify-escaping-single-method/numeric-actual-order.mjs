function make(){record("receiver");return{value(a,b){return a+b}}}console.log(make().value((record("left"),1),(record("right"),2)));
