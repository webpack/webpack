var events=[];function run(){var before=typeof inner;if((events.push("test"),false)){function inner(){}}return before+"|"+typeof inner}console.log(run(),events.join("|"));
