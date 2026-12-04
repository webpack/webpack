## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[14,20] name[25,29] =[30,31] num[32,33] name[39,45] privateId[50,55|51,55]="prop" =[56,57] num[58,59] name[65,71] [[76,77] string[77,92|78,91]="computed prop" ][92,93] :[93,94] name[95,98] name[104,110] name[115,121] ([121,122] )[122,123] {[124,125] }[125,126] name[132,138] privateId[143,150|144,150]="method" ([150,151] )[151,152] {[153,154] }[154,155] name[161,167] *[172,173] name[173,182] ([182,183] )[183,184] {[185,186] }[186,187] name[193,199] name[204,209] name[210,221] ([221,222] )[222,223] {[224,225] }[225,226] }[227,228] end=228
```

## parses: tree

```
undefined
```

## parses: errors

```
error[93,94]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (9:21)
```
