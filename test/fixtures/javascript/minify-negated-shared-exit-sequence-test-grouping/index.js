function f(a){if(!(console.log('test'),a))return this;console.log('one');console.log('two');return this}console.keep=f;f(true);f(false)
