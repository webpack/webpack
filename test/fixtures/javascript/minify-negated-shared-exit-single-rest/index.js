function f(flag){if(!flag)return this;console.log('run');return this}console.keep=f;console.log(f.call({},false),f.call({},true))
