## tokenizes: tokens

```
([0,1] name[1,2] :[2,3] name[4,10] =[11,12] num[13,14] )[14,15] =>[16,18] num[19,20] ;[20,21] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```
