## tokenizes: tokens

```
new[0,3] name[4,5] ([5,6] ...[6,9] .[9,10] name[10,11] )[11,12] ;[12,13] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
