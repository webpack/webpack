function observe(){console.log(observe.caller===f)}function f(flag){if(!flag)return this;observe();observe();return this}console.keep=f;var receiver={};console.log(f.call(receiver,true)===receiver)
