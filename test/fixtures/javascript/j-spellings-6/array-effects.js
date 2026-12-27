(function(){var key="a";console.log(f());function f(){var value={a:2}[key];console.log("effect");unused(value);return[value,value]}function unused(){}})();
