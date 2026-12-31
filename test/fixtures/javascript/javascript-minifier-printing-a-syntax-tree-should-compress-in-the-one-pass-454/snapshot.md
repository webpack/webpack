## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] name[30,31] ([31,32] )[32,33] ;[33,34] break[34,39] ;[39,40] case[40,44] num[45,46] :[46,47] name[47,48] ([48,49] )[49,50] }[50,51] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,52]
      body: SwitchStatement[13,51]
        discriminant: Identifier[20,21] name="d"
        cases[0]: SwitchCase[23,40]
          test: Literal[28,29] value=1 raw="1"
          consequent[0]: ExpressionStatement[30,34]
            expression: CallExpression[30,33]
              callee: Identifier[30,31] name="x"
          consequent[1]: BreakStatement[34,40]
        cases[1]: SwitchCase[40,50]
          test: Literal[45,46] value=2 raw="2"
          consequent: ExpressionStatement[47,50]
            expression: CallExpression[47,50]
              callee: Identifier[47,48] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (d) {
    case 1:
      x();
      break;
    case 2:
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(d){case 1:x();break;case 2:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){switch(d){case 1:x();break;case 2:y()}}
```

## prints {"mode":"copy"}: code

```
function f(){switch(d){case 1:x();break;case 2:y()}}
```
