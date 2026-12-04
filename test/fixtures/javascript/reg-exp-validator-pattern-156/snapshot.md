## tokenizes: tokens

```
regexp[0,15|1,13|14,15]=/\p{scx=Latn}/u ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: Literal[0,15] raw="/\\p{scx=Latn}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{scx=Latn}/u;
```
