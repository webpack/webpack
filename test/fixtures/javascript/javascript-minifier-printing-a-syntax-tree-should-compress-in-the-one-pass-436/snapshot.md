## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] name[30,31] ([31,32] )[32,33] ;[33,34] break[34,39] ;[39,40] default[40,47] :[47,48] name[48,49] ([49,50] )[50,51] }[51,52] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body: SwitchStatement[13,52]
        discriminant: Identifier[20,21] name="a"
        cases[0]: SwitchCase[23,40]
          test: Literal[28,29] value=1 raw="1"
          consequent[0]: ExpressionStatement[30,34]
            expression: CallExpression[30,33]
              callee: Identifier[30,31] name="b"
          consequent[1]: BreakStatement[34,40]
        cases[1]: SwitchCase[40,51]
          consequent: ExpressionStatement[48,51]
            expression: CallExpression[48,51]
              callee: Identifier[48,49] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (a) {
    case 1:
      b();
      break;
    default:
      c();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(a){case 1:b();break;default:c()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){a===1?b():c()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(a){case 1:b();break;default:c()}}
```
