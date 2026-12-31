## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] num[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] name[30,31] ([31,32] )[32,33] }[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,35]
      body: SwitchStatement[13,34]
        discriminant: Literal[20,21] value=1 raw="1"
        cases: SwitchCase[23,33]
          test: Literal[28,29] value=1 raw="1"
          consequent: ExpressionStatement[30,33]
            expression: CallExpression[30,33]
              callee: Identifier[30,31] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (1) {
    case 1:
      x();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(1){case 1:x()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){x()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(1){case 1:x()}}
```
