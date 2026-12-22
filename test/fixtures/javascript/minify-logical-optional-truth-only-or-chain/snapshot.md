## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[16,17] name[17,20] name[21,22] ;[22,23] num[23,24] ||[24,26] ([26,27] name[27,28] =[28,29] name[29,30] .[30,31] name[31,34] )[34,35] ==/!=/===/!==[35,37] null[37,41] &&[41,43] name[43,44] .[44,45] name[45,48] ([48,49] )[49,50] ||[50,52] name[52,59] .[59,60] name[60,63] ([63,64] string[64,74|65,73]="fallback" )[74,75] }[75,76] name[76,80] ([80,81] {[81,82] name[82,85] :[85,86] null[86,90] }[90,91] )[91,92] ;[92,93] name[93,97] ([97,98] {[98,99] name[99,102] :[102,103] {[103,104] name[104,107] ([107,108] )[108,109] {[109,110] name[110,117] .[117,118] name[118,121] ([121,122] string[122,127|123,126]="run" )[127,128] ;[128,129] return[129,135] false[136,141] }[141,142] }[142,143] }[143,144] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,13] name="test"
    params: Identifier[14,15] name="o"
    body: BlockStatement[16,76]
      body[0]: VariableDeclaration[17,23] kind="let"
        declarations: VariableDeclarator[21,22]
          id: Identifier[21,22] name="t"
      body[1]: ExpressionStatement[23,75]
        expression: LogicalExpression[23,75] operator="||"
          left: LogicalExpression[23,50] operator="||"
            left: Literal[23,24] value=0 raw="0"
            right: LogicalExpression[26,50] operator="&&"
              left: BinaryExpression[26,41] operator="!="
                left: AssignmentExpression[27,34] operator="="
                  left: Identifier[27,28] name="t"
                  right: MemberExpression[29,34]
                    object: Identifier[29,30] name="o"
                    property: Identifier[31,34] name="ref"
                right: Literal[37,41] raw="null"
              right: CallExpression[43,50]
                callee: MemberExpression[43,48]
                  object: Identifier[43,44] name="t"
                  property: Identifier[45,48] name="run"
          right: CallExpression[52,75]
            callee: MemberExpression[52,63]
              object: Identifier[52,59] name="console"
              property: Identifier[60,63] name="log"
            arguments: Literal[64,74] value="fallback" raw="'fallback'"
  body[1]: ExpressionStatement[76,93]
    expression: CallExpression[76,92]
      callee: Identifier[76,80] name="test"
      arguments: ObjectExpression[81,91]
        properties: Property[82,90] kind="init"
          key: Identifier[82,85] name="ref"
          value: Literal[86,90] raw="null"
  body[2]: ExpressionStatement[93,146]
    expression: CallExpression[93,145]
      callee: Identifier[93,97] name="test"
      arguments: ObjectExpression[98,144]
        properties: Property[99,143] kind="init"
          key: Identifier[99,102] name="ref"
          value: ObjectExpression[103,143]
            properties: Property[104,142] method kind="init"
              key: Identifier[104,107] name="run"
              value: FunctionExpression[107,142]
                body: BlockStatement[109,142]
                  body[0]: ExpressionStatement[110,129]
                    expression: CallExpression[110,128]
                      callee: MemberExpression[110,121]
                        object: Identifier[110,117] name="console"
                        property: Identifier[118,121] name="log"
                      arguments: Literal[122,127] value="run" raw="'run'"
                  body[1]: ReturnStatement[129,141]
                    argument: Literal[136,141] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function test(o) {
  let t;
  0 || (t = o.ref) != null && t.run() || console.log("fallback");
}
test({ ref: null });
test({
  ref: {
    run() {
      console.log("run");
      return false;
    },
  },
});
```

## prints {"mode":"minify"}: code

```
function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log("fallback")}test({ref:null});test({ref:{run(){console.log("run");return false}}});
```

## prints {"ecma":2020,"compress":{"ecma":2020},"mangle":false,"module":false,"mode":"minify"}: code

```
function test(o){o.ref?.run()||console.log(`fallback`)}test({ref:null}),test({ref:{run:()=>(console.log(`run`),!1)}});
```

## prints {"mode":"copy"}: code

```
function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log('fallback')}test({ref:null});test({ref:{run(){console.log('run');return false}}});

```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function test(o){o.ref?.run()||console.log(`fallback`)}test({ref:null}),test({ref:{run:()=>(console.log(`run`),!1)}});
```
