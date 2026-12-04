## tokenizes: tokens

```
([0,1] [[1,2] ([2,3] name[3,4] )[4,5] ][5,6] =[7,8] num[9,10] ,[10,11] ([12,13] name[13,14] .[14,15] name[15,16] )[16,17] )[17,18] =>[19,21] {[22,23] with[24,28] ([29,30] name[30,31] )[31,32] {[33,34] }[34,35] }[36,37] ;[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[2,3]:invalid-parenthesized-assignment error[13,14]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:2)
```
