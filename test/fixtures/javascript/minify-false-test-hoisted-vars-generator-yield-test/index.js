function* run(){if((yield 1,false)){if(unknown())var ignore=bad()}return eval("typeof ignore")}var iterator=run();console.log(iterator.next().value,iterator.next().value);
