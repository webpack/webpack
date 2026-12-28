function read(){var object={NaN:3};eval("object.NaN=9");return object[0/0]}console.log(read());
