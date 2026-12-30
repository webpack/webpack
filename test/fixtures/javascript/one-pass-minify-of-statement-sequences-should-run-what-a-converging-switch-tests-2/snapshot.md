## tokenizes: tokens

```
switch[0,6] ([6,7] ([7,8] ([8,9] name[9,10] ([10,11] )[11,12] ,[12,13] name[13,14] )[14,15] )[15,16] )[16,17] {[17,18] default[18,25] :[25,26] name[26,27] ([27,28] )[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: SwitchStatement[0,30]
    discriminant: SequenceExpression[9,14]
      expressions[0]: CallExpression[9,12]
        callee: Identifier[9,10] name="x"
      expressions[1]: Identifier[13,14] name="a"
    cases: SwitchCase[18,29]
      consequent: ExpressionStatement[26,29]
        expression: CallExpression[26,29]
          callee: Identifier[26,27] name="y"
```

## prints {"mode":"beautify"}: code

```
switch (x(), a) {
  default:
    y();
}
```

## prints {"mode":"minify"}: code

```
switch(x(),a){default:y()}
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
x(),a,y();
```

## prints {"mode":"copy"}: code

```
switch(((x(),a))){default:y()}
```
