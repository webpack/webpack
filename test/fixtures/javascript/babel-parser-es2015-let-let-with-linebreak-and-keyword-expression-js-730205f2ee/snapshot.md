## tokenizes: tokens

```
name[0,3] comment[4,14|6,14|4,6]// this[15,19] .[19,20] name[20,21] =[22,23] num[24,25] ;[25,26] name[27,30] comment[31,36|33,34|31,33]/* true[37,41] ;[41,42] name[43,46] null[47,51] ;[51,52] name[53,56] typeof[57,63] name[64,65] ;[65,66] name[67,70] new[71,74] name[75,76] ([76,77] )[77,78] ;[78,79] name[80,83] void[84,88] num[89,90] ;[90,91] end=92
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,19]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'this' (2:0)
```
