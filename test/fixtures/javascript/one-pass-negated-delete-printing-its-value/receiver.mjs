function run(a){if(delete(a+=1));else console.log("never");console.log(this.tag,a)}run.call({tag:"receiver"},1);
