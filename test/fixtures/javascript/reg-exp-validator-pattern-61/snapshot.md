## tokenizes: tokens

```
regexp[0,4|1,3]=/\1/ ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,4] raw="/\\1/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\1/;
```
