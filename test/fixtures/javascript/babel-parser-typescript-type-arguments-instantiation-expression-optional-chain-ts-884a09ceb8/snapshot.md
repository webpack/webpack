## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] </>/<=/>=[4,5] name[5,6] </>/<=/>=[6,7] ;[7,8] name[9,10] ?.[10,12] name[12,13] </>/<=/>=[13,14] name[14,15] </>/<=/>=[15,16] ([16,17] )[17,18] ;[18,19] end=20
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
