## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] {[5,6] if[6,8] ([8,9] name[9,10] )[10,11] switch[11,17] ([17,18] name[18,19] )[19,20] {[20,21] case[21,25] num[26,27] :[27,28] name[28,29] ([29,30] )[30,31] }[31,32] }[32,33] else[33,37] name[38,39] ([39,40] )[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: IfStatement[0,41]
    test: Identifier[3,4] name="p"
    consequent: BlockStatement[5,33]
      body: IfStatement[6,32]
        test: Identifier[9,10] name="c"
        consequent: SwitchStatement[11,32]
          discriminant: Identifier[18,19] name="d"
          cases: SwitchCase[21,31]
            test: Literal[26,27] value=1 raw="1"
            consequent: ExpressionStatement[28,31]
              expression: CallExpression[28,31]
                callee: Identifier[28,29] name="x"
    alternate: ExpressionStatement[38,41]
      expression: CallExpression[38,41]
        callee: Identifier[38,39] name="z"
```

## prints {"mode":"beautify"}: code

```
if (p) {
  if (c) switch (d) {
    case 1:
    x();
  }
} else z();
```

## prints {"mode":"minify"}: code

```
if(p){if(c)switch(d){case 1:x()}}else z();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(p){if(c)if(d===1)x()}else z();
```

## prints {"mode":"copy"}: code

```
if(p){if(c)switch(d){case 1:x()}}else z()
```
