let box={get value(){console.log("get");return {field:4}}};function run(a){if(delete(a=box.value));else console.log("never");console.log(a.field,"field" in a)}run(1);
