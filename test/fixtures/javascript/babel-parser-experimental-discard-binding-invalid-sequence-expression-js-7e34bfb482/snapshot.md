## tokenizes: tokens

```
([0,1] void[1,5] ,[5,6] name[7,8] )[8,9] ;[9,10] ([12,13] name[13,14] ,[14,15] void[16,20] )[20,21] ;[21,22] ([24,25] void[25,29] ,[29,30] ([31,32] )[32,33] =>[34,36] {[37,38] }[38,39] )[39,40] ;[40,41] end=42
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
