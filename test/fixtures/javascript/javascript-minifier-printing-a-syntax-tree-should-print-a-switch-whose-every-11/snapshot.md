## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] comment[12,20|14,18|12,14]/* default[20,27] :[27,28] name[28,29] ([29,30] )[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: SwitchStatement[0,32]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="x"
    cases: SwitchCase[20,31]
      consequent: ExpressionStatement[28,31]
        expression: CallExpression[28,31]
          callee: Identifier[28,29] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (x()) {
  default:
    g();
}
```

## prints {"mode":"minify"}: code

```
switch(x()){default:g()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
switch(x()){/*! c */default:g()}
```

## prints {"mode":"copy"}: code

```
switch(x()){/*! c */default:g()}
```
