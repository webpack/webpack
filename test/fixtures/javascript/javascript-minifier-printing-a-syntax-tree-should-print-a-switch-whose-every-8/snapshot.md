## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] default[12,19] :[19,20] if[20,22] ([22,23] name[23,24] )[24,25] break[25,30] ;[30,31] name[31,32] ([32,33] )[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: SwitchStatement[0,35]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="x"
    cases: SwitchCase[12,34]
      consequent[0]: IfStatement[20,31]
        test: Identifier[23,24] name="a"
        consequent: BreakStatement[25,31]
      consequent[1]: ExpressionStatement[31,34]
        expression: CallExpression[31,34]
          callee: Identifier[31,32] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (x()) {
  default:
    if (a) break;
    g();
}
```

## prints {"mode":"minify"}: code

```
switch(x()){default:if(a)break;g()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
switch(x()){default:if(a)break;g()}
```

## prints {"mode":"copy"}: code

```
switch(x()){default:if(a)break;g()}
```
