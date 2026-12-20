## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] name[12,13] }[14,15] name[16,18] name[19,22] name[23,27] string[28,31|29,30]="x" ;[31,32] import[33,39] name[40,45] {[46,47] name[48,49] ,[49,50] string[51,56|52,55]="b c" }[57,58] name[59,61] name[62,65] name[66,70] string[71,74|72,73]="x" ;[74,75] import[76,82] name[83,84] ,[84,85] {[86,87] default[88,95] }[96,97] name[98,100] name[101,104] name[105,109] string[110,113|111,112]="x" ;[113,114] import[115,121] {[122,123] }[123,124] name[125,127] name[128,131] name[132,136] string[137,140|138,139]="x" ;[140,141] export[142,148] {[149,150] name[151,152] ,[152,153] name[154,155] }[156,157] name[158,160] name[161,164] name[165,169] string[170,173|171,172]="y" ;[173,174] export[175,181] name[182,187] {[188,189] name[190,191] ,[191,192] string[193,198|194,197]="b c" }[199,200] name[201,203] string[204,210|205,209]="ns 6" name[211,215] string[216,219|217,218]="y" with[220,224] {[225,226] name[227,231] :[231,232] string[233,239|234,238]="json" }[240,241] ;[241,242] end=243
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,18]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:16)
```
