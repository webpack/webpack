var events=[];function fail(){events.push("test");throw "boom"}try{if((fail(),false)){if(unknown())var ignore=bad()}}catch(e){events.push(e)}console.log(typeof ignore,events.join("|"));
