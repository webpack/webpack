## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] case[12,16] num[17,18] :[18,19] case[19,23] name[24,25] ([25,26] )[26,27] :[27,28] default[28,35] :[35,36] name[36,37] ([37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: SwitchStatement[0,40]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="x"
    cases[0]: SwitchCase[12,19]
      test: Literal[17,18] value=1 raw="1"
    cases[1]: SwitchCase[19,28]
      test: CallExpression[24,27]
        callee: Identifier[24,25] name="y"
    cases[2]: SwitchCase[28,39]
      consequent: ExpressionStatement[36,39]
        expression: CallExpression[36,39]
          callee: Identifier[36,37] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (x()) {
  case 1:
  case y():
  default:
    g();
}
```

## prints {"mode":"minify"}: code

```
switch(x()){case 1:case y():default:g()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
switch(x()){case 1:case y():}g();
```

## prints {"mode":"copy"}: code

```
switch(x()){case 1:case y():default:g()}
```
