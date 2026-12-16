## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[16,17] name[17,20] name[21,22] ;[22,23] num[23,24] ||[24,26] ([26,27] name[27,28] =[28,29] name[29,30] .[30,31] name[31,34] )[34,35] ==/!=/===/!==[35,37] null[37,41] &&[41,43] name[43,44] .[44,45] name[45,48] ([48,49] )[49,50] ||[50,52] name[52,59] .[59,60] name[60,63] ([63,64] string[64,74|65,73]="fallback" )[74,75] ;[75,76] name[76,83] .[83,84] name[84,87] ([87,88] name[88,89] ==/!=/===/!==[89,92] name[92,93] .[93,94] name[94,97] )[97,98] }[98,99] name[99,103] ([103,104] {[104,105] name[105,108] :[108,109] null[109,113] }[113,114] )[114,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,13] name="test"
    params: Identifier[14,15] name="o"
    body: BlockStatement[16,99]
      body[0]: VariableDeclaration[17,23] kind="let"
        declarations: VariableDeclarator[21,22]
          id: Identifier[21,22] name="t"
      body[1]: ExpressionStatement[23,76]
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
      body[2]: ExpressionStatement[76,98]
        expression: CallExpression[76,98]
          callee: MemberExpression[76,87]
            object: Identifier[76,83] name="console"
            property: Identifier[84,87] name="log"
          arguments: BinaryExpression[88,97] operator="==="
            left: Identifier[88,89] name="t"
            right: MemberExpression[92,97]
              object: Identifier[92,93] name="o"
              property: Identifier[94,97] name="ref"
  body[1]: ExpressionStatement[99,116]
    expression: CallExpression[99,115]
      callee: Identifier[99,103] name="test"
      arguments: ObjectExpression[104,114]
        properties: Property[105,113] kind="init"
          key: Identifier[105,108] name="ref"
          value: Literal[109,113] raw="null"
```

## prints {"mode":"beautify"}: code

```
function test(o) {
  let t;
  0 || (t = o.ref) != null && t.run() || console.log("fallback");
  console.log(t === o.ref);
}
test({ ref: null });
```

## prints {"mode":"minify"}: code

```
function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log("fallback");console.log(t===o.ref)}test({ref:null});
```

## prints {"ecma":2020,"compress":{"ecma":2020},"mangle":false,"module":false,"mode":"minify"}: code

```
function test(o){let t;(t=o.ref)?.run()||console.log(`fallback`),console.log(t===o.ref)}test({ref:null});
```

## prints {"mode":"copy"}: code

```
function test(o){let t;0||(t=o.ref)!=null&&t.run()||console.log('fallback');console.log(t===o.ref)}test({ref:null});

```
