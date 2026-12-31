## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] for[21,24] ([25,26] name[26,27] name[28,30] name[31,32] )[32,33] name[34,35] ([35,36] )[36,37] ;[37,38] break[39,44] ;[44,45] default[46,53] :[53,54] name[55,56] ([56,57] )[57,58] }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: SwitchStatement[0,60]
    discriminant: Identifier[8,9] name="a"
    cases[0]: SwitchCase[13,45]
      test: Literal[18,19] value=3 raw="3"
      consequent[0]: ForOfStatement[21,38]
        left: Identifier[26,27] name="b"
        right: Identifier[31,32] name="c"
        body: ExpressionStatement[34,38]
          expression: CallExpression[34,37]
            callee: Identifier[34,35] name="y"
      consequent[1]: BreakStatement[39,45]
    cases[1]: SwitchCase[46,58]
      consequent: ExpressionStatement[55,58]
        expression: CallExpression[55,58]
          callee: Identifier[55,56] name="z"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 3:
    for (b of c) y();
    break;
  default:
    z();
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 3:for(b of c)y();break;default:z()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(a===3)for(b of c)y();else z();
```

## prints {"mode":"copy"}: code

```
switch (a) { case 3: for (b of c) y(); break; default: z() }

```
