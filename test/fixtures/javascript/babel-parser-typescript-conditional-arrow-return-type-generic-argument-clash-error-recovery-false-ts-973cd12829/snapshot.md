## tokenizes: tokens

```
name[0,1] ?[2,3] </>/<=/>=[4,5] name[5,6] </>/<=/>=[6,7] ([7,8] name[8,9] ,[9,10] name[11,12] )[12,13] :[13,14] name[15,16] =>[17,19] name[20,21] :[22,23] name[24,25] ;[25,26] end=27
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
