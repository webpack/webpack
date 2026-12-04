## tokenizes: tokens

```
([0,1] ([1,2] name[2,3] )[3,4] )[4,5] =>[6,8] {[9,10] with[11,15] ([16,17] name[17,18] )[18,19] {[20,21] }[21,22] }[23,24] ;[24,25] ([26,27] [[27,28] ([28,29] name[29,30] )[30,31] ][31,32] =[33,34] num[35,36] )[36,37] =>[38,40] {[41,42] with[43,47] ([48,49] name[49,50] )[50,51] {[52,53] }[53,54] }[55,56] ;[56,57] ([58,59] ([59,60] name[60,61] )[61,62] ,[62,63] ([64,65] name[65,66] .[66,67] name[67,68] )[68,69] )[69,70] =>[71,73] {[74,75] }[75,76] ;[76,77] end=78
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[1,2]:invalid-parenthesized-assignment error[11,15]:strict-with
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:1)
```
