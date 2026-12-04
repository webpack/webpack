## tokenizes: tokens

```
([0,1] ([1,2] ([2,3] name[3,4] )[4,5] =[6,7] num[8,9] )[9,10] )[10,11] =>[12,14] {[15,16] }[16,17] ;[17,18] ([19,20] ([20,21] ([21,22] [[22,23] name[23,24] ][24,25] )[25,26] =[27,28] num[29,30] )[30,31] )[31,32] =>[33,35] {[36,37] }[37,38] ;[38,39] ([40,41] ([41,42] name[42,43] )[43,44] _=[45,47] num[48,49] )[49,50] =>[51,53] {[54,55] }[55,56] ;[56,57] end=58
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[1,2]:invalid-parenthesized-assignment warning[21,22]:invalid-lhs warning[20,21]:invalid-parenthesized-assignment warning[41,42]:invalid-parenthesized-assignment error[43,44]:missing-eq-in-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:1)
```
