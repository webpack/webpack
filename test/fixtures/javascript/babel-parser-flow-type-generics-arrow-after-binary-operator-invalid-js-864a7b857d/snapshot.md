## tokenizes: tokens

```
name[0,1] +/-[2,3] </>/<=/>=[4,5] name[5,6] </>/<=/>=[6,7] ([7,8] )[8,9] =>[10,12] num[13,14] ;[14,15] end=16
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
