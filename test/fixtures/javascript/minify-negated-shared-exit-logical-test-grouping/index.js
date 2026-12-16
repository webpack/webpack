function f(a,b){if(!(a||b))return this;console.log('one');console.log('two');return this}console.keep=f;f(false,true);f(false,false)
