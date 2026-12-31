## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] switch[5,11] ([11,12] name[12,13] )[13,14] {[14,15] case[15,19] num[20,21] :[21,22] if[22,24] ([24,25] name[25,26] )[26,27] name[27,28] ([28,29] )[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: IfStatement[0,31]
    test: Identifier[3,4] name="c"
    consequent: SwitchStatement[5,31]
      discriminant: Identifier[12,13] name="d"
      cases: SwitchCase[15,30]
        test: Literal[20,21] value=1 raw="1"
        consequent: IfStatement[22,30]
          test: Identifier[25,26] name="a"
          consequent: ExpressionStatement[27,30]
            expression: CallExpression[27,30]
              callee: Identifier[27,28] name="b"
```

## prints {"mode":"beautify"}: code

```
if (c) switch (d) {
  case 1:
    if (a) b();
}
```

## prints {"mode":"minify"}: code

```
if(c)switch(d){case 1:if(a)b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
c&&d===1&&a&&b();
```

## prints {"mode":"copy"}: code

```
if(c)switch(d){case 1:if(a)b()}
```
