## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] name[30,31] ([31,32] )[32,33] ;[33,34] name[34,35] ([35,36] )[36,37] }[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,39]
      body: SwitchStatement[13,38]
        discriminant: Identifier[20,21] name="a"
        cases: SwitchCase[23,37]
          test: Literal[28,29] value=1 raw="1"
          consequent[0]: ExpressionStatement[30,34]
            expression: CallExpression[30,33]
              callee: Identifier[30,31] name="b"
          consequent[1]: ExpressionStatement[34,37]
            expression: CallExpression[34,37]
              callee: Identifier[34,35] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (a) {
    case 1:
      b();
      c();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(a){case 1:b();c()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(a===1)b(),c()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(a){case 1:b();c()}}
```
