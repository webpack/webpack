## tokenizes: tokens

```
name[0,3] ([3,4] ?[4,5] ,[5,6] name[6,7] ,[7,8] ?[8,9] )[9,10] name[12,15] .[15,16] name[16,19] ([19,20] ?[20,21] ,[21,22] name[23,24] ,[24,25] ?[26,27] )[27,28] end=29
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
