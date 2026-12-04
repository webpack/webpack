## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] =[5,6] num[7,8] }[9,10] :[10,11] name[12,13] =[14,15] {[16,17] }[17,18] )[18,19] =>[20,22] {[23,24] }[24,25] ;[25,26] ([27,28] [[28,29] name[29,30] ][30,31] :[31,32] name[33,34] =[35,36] [[37,38] ][38,39] )[39,40] =>[41,43] {[44,45] }[45,46] ;[46,47] end=48
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
