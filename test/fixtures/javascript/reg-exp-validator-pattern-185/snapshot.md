## tokenizes: tokens

```
regexp[0,10|1,8|9,10]=/[\P{L}]/u ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: Literal[0,10] raw="/[\\P{L}]/u"
```

## prints {"mode":"beautify"}: code

```
/[\P{L}]/u;
```
