## tokenizes: tokens

```
num[0,2] |[3,4] </>/<=/>=[4,5] ([6,7] %[7,8] ,[8,9] %[10,11] )[11,12] ;[12,13] end=14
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
