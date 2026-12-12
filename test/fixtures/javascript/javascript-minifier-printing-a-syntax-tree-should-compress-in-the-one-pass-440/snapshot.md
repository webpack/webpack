## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] {[18,19] switch[19,25] ([25,26] name[26,27] )[27,28] {[28,29] case[29,33] num[34,35] :[35,36] name[36,37] ([37,38] )[38,39] }[39,40] }[40,41] else[41,45] name[46,47] ([47,48] )[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body: IfStatement[13,49]
        test: Identifier[16,17] name="c"
        consequent: BlockStatement[18,41]
          body: SwitchStatement[19,40]
            discriminant: Identifier[26,27] name="d"
            cases: SwitchCase[29,39]
              test: Literal[34,35] value=1 raw="1"
              consequent: ExpressionStatement[36,39]
                expression: CallExpression[36,39]
                  callee: Identifier[36,37] name="b"
        alternate: ExpressionStatement[46,49]
          expression: CallExpression[46,49]
            callee: Identifier[46,47] name="e"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (c) {
    switch (d) {
      case 1:
      b();
    }
  } else e();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(c){switch(d){case 1:b()}}else e()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(c){if(d===1)b()}else e()}
```

## prints {"mode":"copy"}: code

```
function f(){if(c){switch(d){case 1:b()}}else e()}
```
