function local(){var unused;console.log(arguments.length,this===globalThis);console.log("last")}local.call(globalThis,2);
