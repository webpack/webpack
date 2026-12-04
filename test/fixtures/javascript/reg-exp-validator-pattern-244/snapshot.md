## tokenizes: tokens

```
regexp[0,5|1,4]=/\c-/ ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: Literal[0,5] raw="/\\c-/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\c-/;
```
