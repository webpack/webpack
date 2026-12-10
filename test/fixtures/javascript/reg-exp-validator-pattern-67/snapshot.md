## tokenizes: tokens

```
regexp[0,8|1,7]=/(?i:a)/ ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/(?i:a)/"
```

## prints {"mode":"beautify"}: code

```
/(?i:a)/;
```
