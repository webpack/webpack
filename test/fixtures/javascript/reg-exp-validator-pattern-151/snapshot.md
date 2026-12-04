## tokenizes: tokens

```
regexp[0,26|1,24|25,26]=/\p{General_Category=Lu}/u ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: Literal[0,26] raw="/\\p{General_Category=Lu}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{General_Category=Lu}/u;
```
