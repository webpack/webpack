## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] default[12,19] :[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] break[24,29] ;[29,30] comment[30,38|32,36|30,32]/* name[38,39] ([39,40] )[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: SwitchStatement[0,42]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="x"
    cases: SwitchCase[12,41]
      consequent[0]: ExpressionStatement[20,24]
        expression: CallExpression[20,23]
          callee: Identifier[20,21] name="g"
      consequent[1]: BreakStatement[24,30]
      consequent[2]: ExpressionStatement[38,41]
        expression: CallExpression[38,41]
          callee: Identifier[38,39] name="h"
```

## prints {"mode":"beautify"}: code

```
switch (x()) {
  default:
    g();
    break;
    h();
}
```

## prints {"mode":"minify"}: code

```
switch(x()){default:g();break;h()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
switch(x()){default:g();break;/*! c */h()}
```

## prints {"mode":"copy"}: code

```
switch(x()){default:g();break;/*! c */h()}
```
