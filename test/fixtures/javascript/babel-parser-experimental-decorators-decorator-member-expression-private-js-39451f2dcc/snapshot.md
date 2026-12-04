## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] name[19,29] =[30,31] ([32,33] )[33,34] =>[35,37] ([38,39] )[39,40] =>[41,43] {[44,45] }[45,46] name[49,55] privateId[56,67|57,67]="decFactory" =[68,69] ([70,71] )[71,72] =>[73,75] ([76,77] )[77,78] =>[79,81] {[82,83] }[83,84] name[87,93] name[94,97] =[98,99] name[100,101] .[101,102] name[102,112] ([112,113] )[113,114] ;[114,115] name[118,124] privateId[125,129|126,129]="dec" =[130,131] name[132,133] .[133,134] privateId[134,145|135,145]="decFactory" ([145,146] )[146,147] ;[147,148] name[151,157] name[158,162] =[163,164] name[165,166] ;[166,167] name[170,176] privateId[177,182|178,182]="self" =[183,184] name[185,186] ;[186,187] error[190,190]:invalid-or-unexpected-token end=190
```

## parses: tree

```
undefined
```

## parses: errors

```
error[190,190]:invalid-or-unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected character '@' (8:2)
```
