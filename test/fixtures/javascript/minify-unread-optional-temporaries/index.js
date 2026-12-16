(function () {
    const events = [];
    const receiver = {};
    function detached() {
        "use strict";
        return this === undefined;
    }
    function getFunction() {
        events.push(this === receiver, getFunction.caller === invoke);
        return detached;
    }
    Object.defineProperty(receiver, "getter", { get: getFunction });
    function firstArgument() { events.push("first"); return 1; }
    function secondArgument() { events.push("second"); return 2; }
    function invoke() {
        let temporary;
        return (temporary = receiver.getter) == null
            ? void 0
            : temporary(firstArgument(), secondArgument());
    }
    console.log(invoke(), events.join(","));
    events.length = 0;
    const componentValue = {
        get mode() { events.push("mode"); return "EXPLICIT"; }
    };
    function component() {
        events.push(component.caller === reader);
        return componentValue;
    }
    function reader() {
        var temporary;
        return ((temporary = component()) === null || temporary === void 0
            ? void 0
            : temporary.mode) === "EXPLICIT";
    }
    console.log(reader(), events.join(","));
})();
