## tokenizes: tokens

```
regexp[0,18|1,16|17,18]=/\p{Script=Kawi}/u ;[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: Literal[0,18] raw="/\\p{Script=Kawi}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{Script=Kawi}/u;
```
