## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] ,[5,6] name[7,8] )[8,9] =>[10,12] num[13,14] ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
