## tokenizes: tokens

```
name[0,3] {[4,5] name[6,7] ([7,8] )[8,9] {[10,11] }[11,12] }[13,14] =[15,16] name[17,18] ;[18,19] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
