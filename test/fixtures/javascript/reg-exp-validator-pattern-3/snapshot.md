## tokenizes: tokens

```
regexp[0,12|1,11]=/(?=a)(?!b)/ ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: Literal[0,12] raw="/(?=a)(?!b)/"
```

## prints {"mode":"beautify"}: code

```
/(?=a)(?!b)/;
```
