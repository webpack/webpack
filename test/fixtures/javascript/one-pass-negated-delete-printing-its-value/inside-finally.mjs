function run(a){try{if(delete(a+=1));else console.log("never")}finally{console.log("finally",a)}console.log(a)}run(1);
