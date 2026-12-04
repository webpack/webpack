## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] {[5,6] name[6,7] }[7,8] }[8,9] =[10,11] name[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
