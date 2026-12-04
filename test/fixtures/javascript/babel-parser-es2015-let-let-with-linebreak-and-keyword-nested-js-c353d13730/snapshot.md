## tokenizes: tokens

```
{[0,1] name[4,7] if[10,12] ([13,14] name[14,15] )[15,16] {[17,18] }[18,19] }[20,21] function[22,30] name[31,32] ([32,33] )[33,34] {[35,36] name[39,42] return[45,51] ;[51,52] }[53,54] switch[55,61] ([62,63] name[63,64] )[64,65] {[66,67] case[70,74] num[75,76] :[76,77] name[82,85] delete[90,96] name[97,98] .[98,99] name[99,100] ;[100,101] }[102,103] end=104
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,12]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'if' (3:2)
```
