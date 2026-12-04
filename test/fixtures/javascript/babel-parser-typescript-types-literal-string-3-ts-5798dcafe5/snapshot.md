## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] `[7,8] template[8,12] ${[12,14] name[14,17] +/-[18,19] name[20,23] }[23,24] template[24,24] `[24,25] ;[25,26] end=27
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
