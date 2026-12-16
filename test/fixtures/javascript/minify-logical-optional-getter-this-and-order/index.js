let o={get ref(){console.log('get',this===o);return{run(){console.log('run',this===o)}}}};function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log('fallback')}test(o);
