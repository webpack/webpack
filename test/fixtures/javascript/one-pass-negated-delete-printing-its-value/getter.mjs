let box={get value(){console.log("getter");return 3}};function run(a){if(delete(a+=box.value));else console.log("never");console.log(a)}run(1);
