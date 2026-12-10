## tokenizes: tokens

```
regexp[0,15|1,13|14,15]=/\ud83d\ude00/u ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: Literal[0,15] raw="/\\ud83d\\ude00/u"
```

## prints {"mode":"beautify"}: code

```
/\ud83d\ude00/u;
```
