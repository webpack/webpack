function test(o){let t;(t=o.ref)==null||t.run()}test({ref:null});test({ref:{run(){console.log('run')}}});
