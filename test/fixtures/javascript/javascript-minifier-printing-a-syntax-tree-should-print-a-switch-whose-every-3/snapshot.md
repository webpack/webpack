## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] default[12,19] :[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] break[24,29] ;[29,30] name[30,31] ([31,32] )[32,33] }[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: SwitchStatement[0,34]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="x"
    cases: SwitchCase[12,33]
      consequent[0]: ExpressionStatement[20,24]
        expression: CallExpression[20,23]
          callee: Identifier[20,21] name="g"
      consequent[1]: BreakStatement[24,30]
      consequent[2]: ExpressionStatement[30,33]
        expression: CallExpression[30,33]
          callee: Identifier[30,31] name="h"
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
x(),g();
```

## prints {"mode":"copy"}: code

```
switch(x()){default:g();break;h()}
```
