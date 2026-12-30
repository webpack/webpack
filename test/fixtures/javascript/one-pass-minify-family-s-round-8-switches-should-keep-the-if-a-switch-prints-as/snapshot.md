## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] num[17,18] ;[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] break[23,28] ;[28,29] default[29,36] :[36,37] name[37,38] ([38,39] )[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: SwitchStatement[0,41]
    discriminant: Identifier[7,8] name="a"
    cases[0]: SwitchCase[10,29]
      test: Literal[15,16] value=1 raw="1"
      consequent[0]: ExpressionStatement[17,19]
        expression: Literal[17,18] value=0 raw="0"
      consequent[1]: ExpressionStatement[19,23]
        expression: CallExpression[19,22]
          callee: Identifier[19,20] name="f"
      consequent[2]: BreakStatement[23,29]
    cases[1]: SwitchCase[29,40]
      consequent: ExpressionStatement[37,40]
        expression: CallExpression[37,40]
          callee: Identifier[37,38] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    0;
    f();
    break;
  default:
    g();
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:0;f();break;default:g()}
```

## prints {"mode":"copy"}: code

```
switch(a){case 1:0;f();break;default:g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a===1?f():g();
```
