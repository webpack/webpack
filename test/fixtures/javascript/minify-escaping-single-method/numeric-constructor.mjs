function make(){return{value(a,b){return a+b}}}var constructable=function(a,b){return a+b};console.log(make().value(1,2),new constructable(3,4) instanceof constructable);
