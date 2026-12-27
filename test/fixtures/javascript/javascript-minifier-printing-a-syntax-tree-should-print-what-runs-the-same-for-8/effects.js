var events=[];function f(){var x=123;var z=0;z=x&&(z=2);return z}console.log((events.push("before"),0),f(),(events.push("after"),events.join()));
