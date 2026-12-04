## tokenizes: tokens

```
regexp[0,5|1,3|4,5]=/\0/u ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,5] raw="/\\0/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\0/u;
```
