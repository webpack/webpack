## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,26|22,25]="./x" )[26,27] ;[27,28] name[29,32] name[33,34] :[34,35] import[36,42] ([42,43] string[43,48|44,47]="./y" )[48,49] .[49,50] name[50,51] ;[51,52] name[53,56] name[57,58] :[58,59] import[60,66] ([66,67] string[67,71|68,70]="/z" )[71,72] .[72,73] name[73,76] .[76,77] name[77,80] </>/<=/>=[80,81] name[81,87] </>/<=/>=[87,88] ;[88,89] end=90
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
