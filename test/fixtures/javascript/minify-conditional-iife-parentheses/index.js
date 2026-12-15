function run(flag, value) {
    if (flag) {
        (function (argument) {
            console.log(arguments.length, argument);
        })(value);
    }
}
run(true, "taken");
run(false, "skipped");
