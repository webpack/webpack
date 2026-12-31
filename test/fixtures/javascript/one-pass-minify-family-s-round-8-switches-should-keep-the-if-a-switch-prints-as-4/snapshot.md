## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] name[17,18] ([18,19] )[19,20] ,[20,21] name[21,22] ([22,23] )[23,24] ;[24,25] break[25,30] ;[30,31] default[31,38] :[38,39] name[39,40] ([40,41] )[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: SwitchStatement[0,43]
    discriminant: Identifier[7,8] name="a"
    cases[0]: SwitchCase[10,31]
      test: Literal[15,16] value=1 raw="1"
      consequent[0]: ExpressionStatement[17,25]
        expression: SequenceExpression[17,24]
          expressions[0]: CallExpression[17,20]
            callee: Identifier[17,18] name="f"
          expressions[1]: CallExpression[21,24]
            callee: Identifier[21,22] name="g"
      consequent[1]: BreakStatement[25,31]
    cases[1]: SwitchCase[31,42]
      consequent: ExpressionStatement[39,42]
        expression: CallExpression[39,42]
          callee: Identifier[39,40] name="h"
```

## prints {"mode":"beautify"}: code

```
switch (a) {
  case 1:
    f(), g();
    break;
  default:
    h();
}
```

## prints {"mode":"minify"}: code

```
switch(a){case 1:f(),g();break;default:h()}
```

## prints {"mode":"copy"}: code

```
switch(a){case 1:f(),g();break;default:h()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a===1?(f(),g()):h();
```
