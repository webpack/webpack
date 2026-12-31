## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] name[17,18] ([18,19] num[19,20] )[20,21] ;[21,22] break[22,27] ;[27,28] default[28,35] :[35,36] name[36,37] ([37,38] num[38,39] )[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: SwitchStatement[0,41]
    discriminant: Identifier[7,8] name="a"
    cases[0]: SwitchCase[10,28]
      test: Literal[15,16] value=1 raw="1"
      consequent[0]: ExpressionStatement[17,22]
        expression: CallExpression[17,21]
          callee: Identifier[17,18] name="f"
          arguments: Literal[19,20] value=1 raw="1"
      consequent[1]: BreakStatement[22,28]
    cases[1]: SwitchCase[28,40]
      consequent: ExpressionStatement[36,40]
        expression: CallExpression[36,40]
          callee: Identifier[36,37] name="f"
          arguments: Literal[38,39] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    f(1);
    break;
  default:
    f(2);
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:f(1);break;default:f(2)}
```

## prints {"mode":"copy"}: code

```
switch(a){case 1:f(1);break;default:f(2)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a===1?f(1):f(2);
```
