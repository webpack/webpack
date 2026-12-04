## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] ?[3,4] =[5,6] num[7,8] ][8,9] .[9,10] name[10,11] )[11,12] =>[13,15] num[16,17] ;[17,18] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
