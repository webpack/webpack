## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[16,17] name[17,20] name[21,22] ;[22,23] ([23,24] name[24,25] =[25,26] name[26,27] .[27,28] name[28,31] )[31,32] ==/!=/===/!==[32,34] null[34,38] ||[38,40] name[40,41] .[41,42] name[42,45] ([45,46] )[46,47] }[47,48] name[48,52] ([52,53] {[53,54] name[54,57] :[57,58] null[58,62] }[62,63] )[63,64] ;[64,65] name[65,69] ([69,70] {[70,71] name[71,74] :[74,75] {[75,76] name[76,79] ([79,80] )[80,81] {[81,82] name[82,89] .[89,90] name[90,93] ([93,94] string[94,99|95,98]="run" )[99,100] }[100,101] }[101,102] }[102,103] )[103,104] ;[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,13] name="test"
    params: Identifier[14,15] name="o"
    body: BlockStatement[16,48]
      body[0]: VariableDeclaration[17,23] kind="let"
        declarations: VariableDeclarator[21,22]
          id: Identifier[21,22] name="t"
      body[1]: ExpressionStatement[23,47]
        expression: LogicalExpression[23,47] operator="||"
          left: BinaryExpression[23,38] operator="=="
            left: AssignmentExpression[24,31] operator="="
              left: Identifier[24,25] name="t"
              right: MemberExpression[26,31]
                object: Identifier[26,27] name="o"
                property: Identifier[28,31] name="ref"
            right: Literal[34,38] raw="null"
          right: CallExpression[40,47]
            callee: MemberExpression[40,45]
              object: Identifier[40,41] name="t"
              property: Identifier[42,45] name="run"
  body[1]: ExpressionStatement[48,65]
    expression: CallExpression[48,64]
      callee: Identifier[48,52] name="test"
      arguments: ObjectExpression[53,63]
        properties: Property[54,62] kind="init"
          key: Identifier[54,57] name="ref"
          value: Literal[58,62] raw="null"
  body[2]: ExpressionStatement[65,105]
    expression: CallExpression[65,104]
      callee: Identifier[65,69] name="test"
      arguments: ObjectExpression[70,103]
        properties: Property[71,102] kind="init"
          key: Identifier[71,74] name="ref"
          value: ObjectExpression[75,102]
            properties: Property[76,101] method kind="init"
              key: Identifier[76,79] name="run"
              value: FunctionExpression[79,101]
                body: BlockStatement[81,101]
                  body: ExpressionStatement[82,100]
                    expression: CallExpression[82,100]
                      callee: MemberExpression[82,93]
                        object: Identifier[82,89] name="console"
                        property: Identifier[90,93] name="log"
                      arguments: Literal[94,99] value="run" raw="'run'"
```

## prints {"mode":"beautify"}: code

```
function test(o) {
  let t;
  (t = o.ref) == null || t.run();
}
test({ ref: null });
test(
  {
    ref: {
      run() {
        console.log("run");
      }
    }
  }
);
```

## prints {"mode":"minify"}: code

```
function test(o){let t;(t=o.ref)==null||t.run()}test({ref:null});test({ref:{run(){console.log("run")}}});
```

## prints {"ecma":2020,"compress":{"ecma":2020},"mangle":false,"module":false,"mode":"minify"}: code

```
function test(o){o.ref?.run()}test({ref:null}),test({ref:{run(){console.log(`run`)}}});
```

## prints {"mode":"copy"}: code

```
function test(o){let t;(t=o.ref)==null||t.run()}test({ref:null});test({ref:{run(){console.log('run')}}});

```
