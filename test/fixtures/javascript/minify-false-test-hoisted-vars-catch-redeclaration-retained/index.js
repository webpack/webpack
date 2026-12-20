var events=[];try{throw 7}catch(error){if((events.push("test"),false)){if(1)var error=0}console.log(error)}console.log(typeof error,events.join("|"));
