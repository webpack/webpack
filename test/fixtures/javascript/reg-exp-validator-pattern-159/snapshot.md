## tokenizes: tokens

```
regexp[0,19|1,17|18,19]=/\p{Script=Garay}/u ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: Literal[0,19] raw="/\\p{Script=Garay}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{Script=Garay}/u;
```
