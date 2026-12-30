## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] {[30,31] name[31,34] name[35,36] =[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] name[41,42] ([42,43] name[43,44] )[44,45] }[45,46] }[46,47] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,48]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,48]
      body: SwitchStatement[13,47]
        discriminant: Identifier[20,21] name="d"
        cases: SwitchCase[23,46]
          test: Literal[28,29] value=1 raw="1"
          consequent: BlockStatement[30,46]
            body[0]: VariableDeclaration[31,41] kind="let"
              declarations: VariableDeclarator[35,40]
                id: Identifier[35,36] name="x"
                init: CallExpression[37,40]
                  callee: Identifier[37,38] name="g"
            body[1]: ExpressionStatement[41,45]
              expression: CallExpression[41,45]
                callee: Identifier[41,42] name="h"
                arguments: Identifier[43,44] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (d) {
    case 1:
    {
      let x = g();
      h(x);
    }
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(d){case 1:{let x=g();h(x)}}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(d===1){let c=g();h(c)}}
```

## prints {"mode":"copy"}: code

```
function f(){switch(d){case 1:{let x=g();h(x)}}}
```
