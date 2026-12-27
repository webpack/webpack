(function(){var key="a",events=[];console.log(events.push("before"),f(),events.push("after"),events.join());function f(){var value={a:3}[key];unused(value);return value+value}function unused(){}})();
