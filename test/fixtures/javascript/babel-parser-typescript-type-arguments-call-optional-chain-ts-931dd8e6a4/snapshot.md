## tokenizes: tokens

```
name[0,1] ?.[1,3] </>/<=/>=[3,4] name[4,5] </>/<=/>=[5,6] ([6,7] )[7,8] ;[8,9] name[10,11] ?.[11,13] </>/<=/>=[13,14] name[14,15] ,[15,16] name[17,18] </>/<=/>=[18,19] ([19,20] )[20,21] ;[21,22] name[23,24] ?.[25,27] </>/<=/>=[27,28] name[28,29] </>/<=/>=[29,30] ([30,31] )[31,32] ;[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
