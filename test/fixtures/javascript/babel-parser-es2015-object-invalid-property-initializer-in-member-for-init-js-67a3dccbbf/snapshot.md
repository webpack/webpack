## tokenizes: tokens

```
for[0,3] ([4,5] [[5,6] {[6,7] name[7,8] =[8,9] num[9,10] }[10,11] ][11,12] .[12,13] name[13,14] name[15,17] name[18,19] )[19,20] ;[20,21] for[22,25] ([26,27] {[27,28] name[28,29] =[29,30] num[30,31] }[31,32] .[32,33] name[33,34] in[35,37] name[38,39] )[39,40] ;[40,41] for[42,45] ([46,47] {[47,48] name[48,49] =[49,50] num[50,51] }[51,52] .[52,53] name[53,54] =[55,56] num[57,58] ;[58,59] ;[59,60] )[60,61] ;[61,62] end=63
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:invalid-cover-initialized-name
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:8)
```
