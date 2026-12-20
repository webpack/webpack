function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log('fallback');console.log(t===o.ref)}test({ref:null});
