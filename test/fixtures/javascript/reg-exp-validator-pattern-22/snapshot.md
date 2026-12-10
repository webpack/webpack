## tokenizes: tokens

```
regexp[0,3|1,2]=/]/ ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,3] raw="/]/"
```

## prints {"mode":"beautify"}: code

```
/]/;
```
