function run(a){if(delete(a+=1));else console.log("never");console.log(new.target===run,a)}new run(1);
