## tokenizes: tokens

```
regexp[0,20|1,18|19,20]=/\p{Script=Todhri}/u ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: Literal[0,20] raw="/\\p{Script=Todhri}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{Script=Todhri}/u;
```
