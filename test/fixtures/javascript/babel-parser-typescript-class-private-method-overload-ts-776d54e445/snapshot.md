## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] privateId[15,17|16,17]="f" ([17,18] name[18,19] :[19,20] name[21,27] )[27,28] :[28,29] name[30,36] ;[36,37] privateId[40,42|41,42]="f" ([42,43] name[43,44] :[44,45] name[46,52] )[52,53] :[53,54] name[55,61] ;[61,62] privateId[65,67|66,67]="f" ([67,68] name[68,69] :[69,70] name[71,77] |[78,79] name[80,86] )[86,87] :[87,88] name[89,95] |[96,97] name[98,104] {[105,106] return[111,117] ([118,119] typeof[119,125] name[126,127] ==/!=/===/!==[128,131] string[132,140|133,139]="string" )[140,141] ?[142,143] name[144,152] ([152,153] name[153,154] )[154,155] :[156,157] name[158,159] .[159,160] name[160,168] ([168,169] )[169,170] ;[170,171] }[174,175] }[176,177] end=178
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:6)
```
