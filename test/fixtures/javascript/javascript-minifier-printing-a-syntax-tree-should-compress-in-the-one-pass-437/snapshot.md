## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] +/-[21,22] name[22,23] )[23,24] {[24,25] case[25,29] num[30,31] :[31,32] name[32,33] ([33,34] )[34,35] }[35,36] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,37]
      body: SwitchStatement[13,36]
        discriminant: BinaryExpression[20,23] operator="+"
          left: Identifier[20,21] name="a"
          right: Identifier[22,23] name="b"
        cases: SwitchCase[25,35]
          test: Literal[30,31] value=1 raw="1"
          consequent: ExpressionStatement[32,35]
            expression: CallExpression[32,35]
              callee: Identifier[32,33] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (a + b) {
    case 1:
    b();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(a+b){case 1:b()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){switch(a+b){case 1:b()}}
```

## prints {"mode":"copy"}: code

```
function f(){switch(a+b){case 1:b()}}
```
