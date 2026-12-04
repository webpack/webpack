## tokenizes: tokens

```
name[0,5] ([6,7] [[7,8] name[8,9] ?[9,10] ,[10,11] name[12,13] ][13,14] .[14,15] name[15,16] )[16,17] =>[18,20] num[21,22] ;[22,23] end=24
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
