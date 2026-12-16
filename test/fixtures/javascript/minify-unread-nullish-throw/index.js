var a,seen=[];function fail(){eval("");throw Error("stop")}try{(a=fail())!=null||seen.push("bad")}catch(error){seen.push(error.message)}console.log(JSON.stringify(seen));
