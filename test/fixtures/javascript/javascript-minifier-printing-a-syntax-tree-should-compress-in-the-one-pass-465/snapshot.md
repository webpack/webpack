## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] switch[5,11] ([11,12] name[12,13] )[13,14] {[14,15] case[15,19] num[20,21] :[21,22] name[22,23] ([23,24] )[24,25] }[25,26] else[26,30] name[31,32] ([32,33] )[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: IfStatement[0,34]
    test: Identifier[3,4] name="c"
    consequent: SwitchStatement[5,26]
      discriminant: Identifier[12,13] name="d"
      cases: SwitchCase[15,25]
        test: Literal[20,21] value=1 raw="1"
        consequent: ExpressionStatement[22,25]
          expression: CallExpression[22,25]
            callee: Identifier[22,23] name="x"
    alternate: ExpressionStatement[31,34]
      expression: CallExpression[31,34]
        callee: Identifier[31,32] name="y"
```

## prints {"mode":"beautify"}: code

```
if (c) switch (d) {
  case 1:
  x();
} else y();
```

## prints {"mode":"minify"}: code

```
if(c)switch(d){case 1:x()}else y();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(c)switch(d){case 1:x()}else y();
```

## prints {"mode":"copy"}: code

```
if(c)switch(d){case 1:x()}else y()
```
