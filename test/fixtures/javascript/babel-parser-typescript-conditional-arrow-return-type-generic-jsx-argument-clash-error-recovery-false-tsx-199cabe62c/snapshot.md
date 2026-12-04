## tokenizes: tokens

```
name[0,1] ?[2,3] </>/<=/>=[4,5] name[5,6] ,[6,7] </>/<=/>=[7,8] ([8,9] name[9,10] ,[10,11] name[12,13] )[13,14] :[14,15] name[16,17] =>[18,20] name[21,22] :[23,24] name[25,26] ;[26,27] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:4)
```
