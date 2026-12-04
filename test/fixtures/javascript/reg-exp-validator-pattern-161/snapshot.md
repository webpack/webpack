## tokenizes: tokens

```
regexp[0,12|1,10|11,12]=/\p{Emoji}/u ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: Literal[0,12] raw="/\\p{Emoji}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{Emoji}/u;
```
