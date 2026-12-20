## tokenizes: tokens

```
regexp[0,8|1,7]=/\u{41}/ ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/\\u{41}/"
```

## prints {"mode":"beautify"}: code

```
/\u{41}/;
```
