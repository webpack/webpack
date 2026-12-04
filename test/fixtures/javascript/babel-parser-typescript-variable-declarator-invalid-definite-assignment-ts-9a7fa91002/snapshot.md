## tokenizes: tokens

```
var[0,3] name[4,5] !/~[5,6] :[6,7] name[8,14] =[15,16] num[17,18] ;[18,19] name[20,23] name[24,25] !/~[25,26] :[26,27] name[28,34] =[35,36] num[37,38] ;[38,39] const[40,45] name[46,47] !/~[47,48] :[48,49] name[50,56] =[57,58] num[59,60] ;[60,61] {[62,63] name[66,71] name[72,73] !/~[73,74] :[74,75] name[76,82] =[83,84] num[85,86] ;[86,87] name[90,95] name[96,101] name[102,104] !/~[104,105] :[105,106] name[107,113] =[114,115] num[116,117] ;[117,118] }[119,120] end=121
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
