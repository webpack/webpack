## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] new[9,12] ([13,14] class[14,19] name[20,25] {[26,27] privateId[30,39|31,39]="property" ;[39,40] name[44,50] ([51,52] )[52,53] {[54,55] return[60,66] ^[67,68] ^[68,69] +/-[70,71] this[72,76] .[76,77] privateId[77,86|78,86]="property" ;[86,87] }[90,91] }[92,93] )[93,94] ;[94,95] end=96
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
