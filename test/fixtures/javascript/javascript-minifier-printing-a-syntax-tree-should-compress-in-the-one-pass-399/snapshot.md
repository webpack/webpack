## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] name[14,17] name[18,19] =[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] name[24,25] ([25,26] name[26,27] )[27,28] }[28,29] {[29,30] name[30,33] name[34,35] =[35,36] name[36,37] ([37,38] )[38,39] ;[39,40] name[40,41] ([41,42] name[42,43] )[43,44] }[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,46]
      body[0]: BlockStatement[13,29]
        body[0]: VariableDeclaration[14,24] kind="let"
          declarations: VariableDeclarator[18,23]
            id: Identifier[18,19] name="y"
            init: CallExpression[20,23]
              callee: Identifier[20,21] name="g"
        body[1]: ExpressionStatement[24,28]
          expression: CallExpression[24,28]
            callee: Identifier[24,25] name="h"
            arguments: Identifier[26,27] name="y"
      body[1]: BlockStatement[29,45]
        body[0]: VariableDeclaration[30,40] kind="let"
          declarations: VariableDeclarator[34,39]
            id: Identifier[34,35] name="y"
            init: CallExpression[36,39]
              callee: Identifier[36,37] name="k"
        body[1]: ExpressionStatement[40,44]
          expression: CallExpression[40,44]
            callee: Identifier[40,41] name="h"
            arguments: Identifier[42,43] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    let y = g();
    h(y);
  }
  {
    let y = k();
    h(y);
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){{let y=g();h(y)}{let y=k();h(y)}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){{let y=g();h(y)}{let y=k();h(y)}}
```

## prints {"mode":"copy"}: code

```
function f(){{let y=g();h(y)}{let y=k();h(y)}}
```
