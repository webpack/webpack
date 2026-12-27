function f(){var x=123;var z=0;z=x&&(z=2);eval("console.log(x)");return z}console.log(f());
