## tokenizes: tokens

```
regexp[0,10|1,9]=/\377\400/ ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: Literal[0,10] raw="/\\377\\400/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\377\400/;
```
