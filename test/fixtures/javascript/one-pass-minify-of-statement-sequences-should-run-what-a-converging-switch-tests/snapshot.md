## tokenizes: tokens

```
switch[0,6] ([6,7] ([7,8] name[8,9] ([9,10] )[10,11] )[11,12] )[12,13] {[13,14] case[14,18] num[19,20] :[20,21] default[21,28] :[28,29] name[29,30] ([30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: SwitchStatement[0,33]
    discriminant: CallExpression[8,11]
      callee: Identifier[8,9] name="x"
    cases[0]: SwitchCase[14,21]
      test: Literal[19,20] value=1 raw="1"
    cases[1]: SwitchCase[21,32]
      consequent: ExpressionStatement[29,32]
        expression: CallExpression[29,32]
          callee: Identifier[29,30] name="y"
```

## prints {"mode":"beautify"}: code

```
switch (x()) {
  case 1:
  default:
    y();
}
```

## prints {"mode":"minify"}: code

```
switch(x()){case 1:default:y()}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
x(),y();
```

## prints {"mode":"copy"}: code

```
switch((x())){case 1:default:y()}
```
