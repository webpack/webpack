## tokenizes: tokens

```
name[0,5] ([5,6] void[6,10] ,[10,11] name[12,13] )[13,14] ;[14,15] name[17,22] ([22,23] name[23,24] ,[24,25] void[26,30] )[30,31] ;[31,32] name[34,39] ([39,40] void[40,44] ,[44,45] ([46,47] )[47,48] =>[49,51] {[52,53] }[53,54] )[54,55] ;[55,56] end=57
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
