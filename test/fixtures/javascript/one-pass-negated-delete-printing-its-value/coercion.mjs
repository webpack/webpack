let box={valueOf(){console.log("coerce");return 3}};function run(a){if(delete(a+=box));else console.log("never");console.log(a)}run(1);
