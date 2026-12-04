## tokenizes: tokens

```
new[0,3] name[4,5] </>/<=/>=[5,6] name[6,7] </>/<=/>=[7,8] ([8,9] )[9,10] ;[10,11] new[12,15] name[16,17] </>/<=/>=[17,18] name[18,19] ,[19,20] name[21,22] </>/<=/>=[22,23] ([23,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
