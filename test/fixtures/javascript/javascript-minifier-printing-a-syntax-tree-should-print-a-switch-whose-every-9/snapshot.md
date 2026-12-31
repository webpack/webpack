## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] default[12,19] :[19,20] var[20,23] name[24,25] =[25,26] num[26,27] ;[27,28] name[28,29] ([29,30] name[30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: SwitchStatement[0,33]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="x"
    cases: SwitchCase[12,32]
      consequent[0]: VariableDeclaration[20,28] kind="var"
        declarations: VariableDeclarator[24,27]
          id: Identifier[24,25] name="v"
          init: Literal[26,27] value=1 raw="1"
      consequent[1]: ExpressionStatement[28,32]
        expression: CallExpression[28,32]
          callee: Identifier[28,29] name="g"
          arguments: Identifier[30,31] name="v"
```

## prints {"mode":"beautify"}: code

```
switch (x()) {
  default:
    var v = 1;
    g(v);
}
```

## prints {"mode":"minify"}: code

```
switch(x()){default:var v=1;g(v)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
x();var v=1;g(v);
```

## prints {"mode":"copy"}: code

```
switch(x()){default:var v=1;g(v)}
```
