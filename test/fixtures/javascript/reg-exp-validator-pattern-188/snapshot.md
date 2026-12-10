## tokenizes: tokens

```
regexp[0,14|1,12|13,14]=/(?i:\P{Lu})/v ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: Literal[0,14] raw="/(?i:\\P{Lu})/v"
```

## prints {"mode":"beautify"}: code

```
/(?i:\P{Lu})/v;
```
