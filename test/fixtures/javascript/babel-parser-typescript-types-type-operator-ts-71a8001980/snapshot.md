## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] name[7,12] name[13,14] ;[14,15] name[16,19] name[20,21] :[21,22] name[23,29] name[30,36] ;[36,37] name[38,41] name[42,43] :[43,44] name[45,53] name[54,60] [[60,61] ][61,62] ;[62,63] name[64,67] name[68,70] :[70,71] name[72,80] [[81,82] name[82,88] ,[88,89] name[90,96] ][96,97] ;[97,98] end=99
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
