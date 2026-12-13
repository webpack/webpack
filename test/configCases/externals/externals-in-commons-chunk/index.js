it("should not move externals into the commons chunk", function() {
    var fs = require("fs");
    var source1 = fs.readFileSync(__dirname + "/main.js", "utf-8");
    var source2 = fs.readFileSync(__dirname + "/other.js", "utf-8");
    var source3 = fs.readFileSync(__dirname + "/common.js", "utf-8");
    // a minimizer folds each external's expression into its value
    var external = /exports\s*=\s*(?:1\s*\+\s*2|3)\b/;
    var external2 = /exports\s*=\s*(?:3\s*\+\s*4|7)\b/;
    var external3 = /exports\s*=\s*(?:5\s*\+\s*6|11)\b/;
    expect(source1).toMatch(external);
    expect(source1).toMatch(external2);
    expect(source2).toMatch(external);
    expect(source2).toMatch(external3);
    expect(source3).not.toMatch(external);
    expect(source3).not.toMatch(external2);
    expect(source3).not.toMatch(external3);
    if (!__non_webpack_require__("process").env.WEBPACK_TEST_MINIMIZE) {
        expect(source1).toMatch("1+" + (1+1));
        expect(source1).toMatch("3+" + (2+2));
        expect(source2).toMatch("1+" + (1+1));
        expect(source2).toMatch("5+" + (3+3));
        expect(source3).not.toMatch("1+" + (1+1));
        expect(source3).not.toMatch("3+" + (2+2));
        expect(source3).not.toMatch("5+" + (3+3));
    }

    require("external");
    require("external2");
    require("./module");
});
