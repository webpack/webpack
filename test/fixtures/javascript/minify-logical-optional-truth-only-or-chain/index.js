function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log('fallback')}test({ref:null});test({ref:{run(){console.log('run');return false}}});
