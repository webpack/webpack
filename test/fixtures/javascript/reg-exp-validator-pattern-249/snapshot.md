## tokenizes: tokens

```
regexp[0,7|1,6]=/\1(a)/ ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Literal[0,7] raw="/\\1(a)/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\1(a)/;
```
