## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[19,27] name[28,30] ([30,31] name[31,32] )[32,33] {[34,35] var[44,47] name[48,49] =[50,51] ([52,53] name[53,60] .[60,61] name[61,64] ([64,65] )[65,66] ,[66,67] name[68,69] )[69,70] ;[70,71] name[80,86] .[86,87] name[87,91] ([91,92] name[92,93] )[93,94] .[94,95] name[95,102] ([102,103] function[103,111] ([112,113] name[113,114] )[114,115] {[116,117] name[130,137] .[137,138] name[138,141] ([141,142] name[142,143] )[143,144] ;[144,145] name[158,165] .[165,166] name[166,169] ([169,170] name[170,171] )[171,172] ;[172,173] name[186,193] .[193,194] name[194,197] ([197,198] name[198,199] [[199,200] name[200,201] ][201,202] )[202,203] ;[203,204] }[213,214] )[214,215] ;[215,216] }[221,222] try[227,230] {[231,232] name[241,242] =[243,244] {[245,246] name[247,248] :[248,249] num[250,251] }[252,253] ;[253,254] name[263,265] ([265,266] name[266,267] )[267,268] ;[268,269] }[274,275] catch[276,281] {[282,283] }[283,284] }[285,286] )[286,287] ([287,288] )[288,289] ;[289,290] end=291
```

## parses: tree

```
Program[0,291] sourceType="module"
  body: ExpressionStatement[0,290]
    expression: CallExpression[0,289]
      callee: FunctionExpression[1,286]
        body: BlockStatement[13,286]
          body[0]: FunctionDeclaration[19,222]
            id: Identifier[28,30] name="WL"
            params: Identifier[31,32] name="t"
            body: BlockStatement[34,222]
              body[0]: VariableDeclaration[44,71] kind="var"
                declarations: VariableDeclarator[48,70]
                  id: Identifier[48,49] name="n"
                  init: SequenceExpression[53,69]
                    expressions[0]: CallExpression[53,66]
                      callee: MemberExpression[53,64]
                        object: Identifier[53,60] name="console"
                        property: Identifier[61,64] name="log"
                    expressions[1]: Identifier[68,69] name="t"
              body[1]: ExpressionStatement[80,216]
                expression: CallExpression[80,215]
                  callee: MemberExpression[80,102]
                    object: CallExpression[80,94]
                      callee: MemberExpression[80,91]
                        object: Identifier[80,86] name="Object"
                        property: Identifier[87,91] name="keys"
                      arguments: Identifier[92,93] name="n"
                    property: Identifier[95,102] name="forEach"
                  arguments: FunctionExpression[103,214]
                    params: Identifier[113,114] name="t"
                    body: BlockStatement[116,214]
                      body[0]: ExpressionStatement[130,145]
                        expression: CallExpression[130,144]
                          callee: MemberExpression[130,141]
                            object: Identifier[130,137] name="console"
                            property: Identifier[138,141] name="log"
                          arguments: Identifier[142,143] name="n"
                      body[1]: ExpressionStatement[158,173]
                        expression: CallExpression[158,172]
                          callee: MemberExpression[158,169]
                            object: Identifier[158,165] name="console"
                            property: Identifier[166,169] name="log"
                          arguments: Identifier[170,171] name="t"
                      body[2]: ExpressionStatement[186,204]
                        expression: CallExpression[186,203]
                          callee: MemberExpression[186,197]
                            object: Identifier[186,193] name="console"
                            property: Identifier[194,197] name="log"
                          arguments: MemberExpression[198,202] computed
                            object: Identifier[198,199] name="n"
                            property: Identifier[200,201] name="t"
          body[1]: TryStatement[227,284]
            block: BlockStatement[231,275]
              body[0]: ExpressionStatement[241,254]
                expression: AssignmentExpression[241,253] operator="="
                  left: Identifier[241,242] name="t"
                  right: ObjectExpression[245,253]
                    properties: Property[247,251] kind="init"
                      key: Identifier[247,248] name="a"
                      value: Literal[250,251] value=1 raw="1"
              body[1]: ExpressionStatement[263,269]
                expression: CallExpression[263,268]
                  callee: Identifier[263,265] name="WL"
                  arguments: Identifier[266,267] name="t"
            handler: CatchClause[276,284]
              body: BlockStatement[282,284]
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function WL(t) {
      var n = (console.log(), t);
      Object.keys(n).forEach(function (t) {
        console.log(n);
        console.log(t);
        console.log(n[t]);
      });
    }
    try {
      t = { a: 1 };
      WL(t);
    } catch {}
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function WL(t){var n=(console.log(),t);Object.keys(n).forEach(function(t){console.log(n);console.log(t);console.log(n[t])})}try{t={a:1};WL(t)}catch{}})();
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
try{t={a:1},function(t){var n=(console.log(),t);Object.keys(n).forEach(function(t){console.log(n);console.log(t);console.log(n[t])})}(t)}catch{}
```

## prints {"mode":"copy"}: code

```
(function () {
    function WL(t) {
        var n = (console.log(), t);
        Object.keys(n).forEach(function (t) {
            console.log(n);
            console.log(t);
            console.log(n[t]);
        });
    }
    try {
        t = { a: 1 };
        WL(t);
    } catch {}
})();

```
