let o={get f(){console.log('get');return function(){'use strict';console.log('unbound',this===undefined)}}};function test(o){let t;0||(t=o.f)!=null&&t()||console.log('fallback')}test(o);
