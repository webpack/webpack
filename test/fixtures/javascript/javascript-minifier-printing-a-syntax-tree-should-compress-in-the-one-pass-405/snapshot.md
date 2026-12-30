## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] {[31,32] var[32,35] name[36,37] =[37,38] name[38,39] ([39,40] )[40,41] ;[41,42] name[42,43] ([43,44] name[44,45] )[45,46] }[46,47] }[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,49]
      body: SwitchStatement[14,48]
        discriminant: Identifier[21,22] name="x"
        cases: SwitchCase[24,47]
          test: Literal[29,30] value=1 raw="1"
          consequent: BlockStatement[31,47]
            body[0]: VariableDeclaration[32,42] kind="var"
              declarations: VariableDeclarator[36,41]
                id: Identifier[36,37] name="y"
                init: CallExpression[38,41]
                  callee: Identifier[38,39] name="g"
            body[1]: ExpressionStatement[42,46]
              expression: CallExpression[42,46]
                callee: Identifier[42,43] name="h"
                arguments: Identifier[44,45] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  switch (x) {
    case 1:
    {
      var y = g();
      h(y);
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function f(x){switch(x){case 1:{var y=g();h(y)}}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(c){if(c===1){var a=g();h(a)}}
```

## prints {"mode":"copy"}: code

```
function f(x){switch(x){case 1:{var y=g();h(y)}}}
```
