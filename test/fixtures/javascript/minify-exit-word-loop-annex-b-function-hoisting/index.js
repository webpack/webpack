function f(){console.log(typeof inner);do{function inner(){};mark("continue")}while(0);console.log(typeof inner)}function mark(value){console.log(value)}f();
