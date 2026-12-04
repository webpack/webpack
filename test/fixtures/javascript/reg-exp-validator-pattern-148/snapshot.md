## tokenizes: tokens

```
regexp[0,13|1,11|12,13]=/\p{L}\P{L}/u ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: Literal[0,13] raw="/\\p{L}\\P{L}/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{L}\P{L}/u;
```
