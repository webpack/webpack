function choose(flag){if(flag===0)return null;var alias=flag===1?"keep":7;return alias}console.log("custom",choose(0),choose(1),choose(2));
try{throw new Error("custom exact nullable message")}catch(error){console.log(error.name,error.message)}
