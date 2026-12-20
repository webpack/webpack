## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] return[14,20] ;[20,21] var[22,25] name[26,31] =[32,33] num[34,35] ;[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,20]:illegal-return
```

## prints {"mode":"beautify"}: code

```
throws: 'return' outside of function (1:14)
```
