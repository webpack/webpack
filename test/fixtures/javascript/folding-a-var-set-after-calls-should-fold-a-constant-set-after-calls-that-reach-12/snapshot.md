## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,17] )[17,18] {[18,19] class[19,24] name[25,26] {[26,27] name[27,33] {[33,34] name[34,40] ([40,41] name[41,46] )[46,47] }[47,48] }[48,49] var[49,52] name[53,58] =[58,59] num[59,60] ;[60,61] name[61,67] ([67,68] name[68,69] )[69,70] }[70,71] name[71,72] ([72,73] function[73,81] ([81,82] name[82,83] )[83,84] {[84,85] name[85,92] .[92,93] name[93,96] ([96,97] typeof[97,103] name[104,105] ==/!=/===/!==[105,108] string[108,118|109,117]="function" ?[118,119] string[119,123|120,122]="fn" :[123,124] name[124,125] )[125,126] }[126,127] )[127,128] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params: Identifier[11,17] name="report"
    body: BlockStatement[18,71]
      body[0]: ClassDeclaration[19,49]
        id: Identifier[25,26] name="C"
        body: ClassBody[26,49]
          body: StaticBlock[27,48]
            body: ExpressionStatement[34,47]
              expression: CallExpression[34,47]
                callee: Identifier[34,40] name="report"
                arguments: Identifier[41,46] name="value"
      body[1]: VariableDeclaration[49,61] kind="var"
        declarations: VariableDeclarator[53,60]
          id: Identifier[53,58] name="value"
          init: Literal[59,60] value=1 raw="1"
      body[2]: ExpressionStatement[61,70]
        expression: CallExpression[61,70]
          callee: Identifier[61,67] name="report"
          arguments: Identifier[68,69] name="C"
  body[1]: ExpressionStatement[71,128]
    expression: CallExpression[71,128]
      callee: Identifier[71,72] name="f"
      arguments: FunctionExpression[73,127]
        params: Identifier[82,83] name="v"
        body: BlockStatement[84,127]
          body: ExpressionStatement[85,126]
            expression: CallExpression[85,126]
              callee: MemberExpression[85,96]
                object: Identifier[85,92] name="console"
                property: Identifier[93,96] name="log"
              arguments: ConditionalExpression[97,125]
                test: BinaryExpression[97,118] operator="==="
                  left: UnaryExpression[97,105] prefix operator="typeof"
                    argument: Identifier[104,105] name="v"
                  right: Literal[108,118] value="function" raw="\"function\""
                consequent: Literal[119,123] value="fn" raw="\"fn\""
                alternate: Identifier[124,125] name="v"
```

## prints {"mode":"beautify"}: code

```
function f(report) {
  class C {
    static {
      report(value);
    }
  }
  var value = 1;
  report(C);
}
f(function (v) {
  console.log(typeof v === "function" ? "fn" : v);
});
```

## prints {"mode":"minify"}: code

```
function f(report){class C{static{report(value)}}var value=1;report(C)}f(function(v){console.log(typeof v==="function"?"fn":v)});
```

## prints {"mode":"copy"}: code

```
function f(report){class C{static{report(value)}}var value=1;report(C)}f(function(v){console.log(typeof v==="function"?"fn":v)})
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(report){class C{static{report(value)}}var value=1;report(C)}f(function(v){console.log("function"==typeof v?"fn":v)});
```
