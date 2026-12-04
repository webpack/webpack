## tokenizes: tokens

```
regexp[0,4|1,3]=/\k/ ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,4] raw="/\\k/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\k/;
```
