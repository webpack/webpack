## tokenizes: tokens

```
regexp[0,10|1,8|9,10]=/(?-i:a)/v ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: Literal[0,10] raw="/(?-i:a)/v"
```

## prints {"mode":"beautify"}: code

```
/(?-i:a)/v;
```
