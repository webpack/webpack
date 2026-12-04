## tokenizes: tokens

```
regexp[0,6|1,5]=/\8\9/ ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,6] raw="/\\8\\9/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\8\9/;
```
