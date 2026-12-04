## tokenizes: tokens

```
regexp[0,14|1,12|13,14]=/\p{sc=Grek}/u ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: Literal[0,14] raw="/\\p{sc=Grek}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{sc=Grek}/u;
```
