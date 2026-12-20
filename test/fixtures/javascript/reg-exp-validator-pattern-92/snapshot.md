## tokenizes: tokens

```
regexp[0,9|1,8]=/\x41\x4/ ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: Literal[0,9] raw="/\\x41\\x4/"
```

## prints {"mode":"beautify"}: code

```
/\x41\x4/;
```
