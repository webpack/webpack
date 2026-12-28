function rhs(){console.log("rhs");return 2}function run(a){if(delete(a+=rhs()));else console.log("never");console.log(a)}run(1);
