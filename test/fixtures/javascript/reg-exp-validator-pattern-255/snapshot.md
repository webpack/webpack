## tokenizes: tokens

```
regexp[0,6|1,5]=/a\/b/ ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,6] raw="/a\\/b/"
```

## prints {"mode":"beautify"}: code

```
/a\/b/;
```
