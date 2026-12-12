## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] {[18,19] switch[19,25] ([25,26] name[26,27] )[27,28] {[28,29] case[29,33] num[34,35] :[35,36] if[36,38] ([38,39] name[39,40] )[40,41] name[41,42] ([42,43] )[43,44] }[44,45] }[45,46] else[46,50] name[51,52] ([52,53] )[53,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,55]
      body: IfStatement[13,54]
        test: Identifier[16,17] name="c"
        consequent: BlockStatement[18,46]
          body: SwitchStatement[19,45]
            discriminant: Identifier[26,27] name="d"
            cases: SwitchCase[29,44]
              test: Literal[34,35] value=1 raw="1"
              consequent: IfStatement[36,44]
                test: Identifier[39,40] name="a"
                consequent: ExpressionStatement[41,44]
                  expression: CallExpression[41,44]
                    callee: Identifier[41,42] name="b"
        alternate: ExpressionStatement[51,54]
          expression: CallExpression[51,54]
            callee: Identifier[51,52] name="e"
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (c) {
    switch (d) {
      case 1:
      if (a) b();
    }
  } else e();
}
```

## prints {"mode":"minify"}: code

```
function f(){if(c){switch(d){case 1:if(a)b()}}else e()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(c){if(d===1)if(a)b()}else e()}
```

## prints {"mode":"copy"}: code

```
function f(){if(c){switch(d){case 1:if(a)b()}}else e()}
```
