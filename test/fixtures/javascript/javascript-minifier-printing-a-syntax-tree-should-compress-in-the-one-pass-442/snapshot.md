## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,14] :[14,15] switch[15,21] ([21,22] name[22,23] )[23,24] {[24,25] case[25,29] num[30,31] :[31,32] name[32,33] ([33,34] )[34,35] ;[35,36] break[36,41] name[42,43] }[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,45]
      body: LabeledStatement[13,44]
        label: Identifier[13,14] name="l"
        body: SwitchStatement[15,44]
          discriminant: Identifier[22,23] name="d"
          cases: SwitchCase[25,43]
            test: Literal[30,31] value=1 raw="1"
            consequent[0]: ExpressionStatement[32,36]
              expression: CallExpression[32,35]
                callee: Identifier[32,33] name="x"
            consequent[1]: BreakStatement[36,43]
              label: Identifier[42,43] name="l"
```

## prints {"mode":"beautify"}: code

```
function f() {
  l: switch (d) {
    case 1:
      x();
      break l;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){l:switch(d){case 1:x();break l}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){d===1&&x()}
```

## prints {"mode":"copy"}: code

```
function f(){l:switch(d){case 1:x();break l}}
```
