let o={get ref(){console.log('get');throw Error('boom')}};function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log('fallback')}try{test(o)}catch(e){console.log(e.name,e.message)}
