function callerCheck(){return callerCheck.caller===run}function run(){var events=[];do{events.push("continue",callerCheck());continue}while(false);return events.join("|")}console.log(run());
