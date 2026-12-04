## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ?[3,4] ,[4,5] name[6,7] ][7,8] .[8,9] name[9,10] )[10,11] =>[12,14] num[15,16] ;[16,17] end=18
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
