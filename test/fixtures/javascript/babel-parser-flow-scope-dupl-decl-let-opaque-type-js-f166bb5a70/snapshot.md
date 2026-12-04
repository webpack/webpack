## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,17] name[18,22] name[23,24] =[25,26] {[27,28] }[28,29] ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:7)
```
