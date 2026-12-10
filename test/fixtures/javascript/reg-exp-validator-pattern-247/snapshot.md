## tokenizes: tokens

```
regexp[0,10|1,9]=/(?=a){2}/ ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: Literal[0,10] raw="/(?=a){2}/"
```

## prints {"mode":"beautify"}: code

```
/(?=a){2}/;
```
