## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] )[8,9] name[10,11] :[11,12] name[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: WhileStatement[0,15]
    test: Identifier[7,8] name="x"
    body: LabeledStatement[10,15]
      label: Identifier[10,11] name="a"
      body: ExpressionStatement[13,15]
        expression: Identifier[13,14] name="b"
```

## prints {"mode":"beautify"}: code

```
while (x) a: b;
```

## prints {"mode":"minify"}: code

```
while(x)a:b;
```
