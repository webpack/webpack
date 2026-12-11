## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,14] name[15,19] string[20,25|21,24]="mod" ;[25,26] export[27,33] name[34,35] name[36,40] string[41,46|42,45]="mod" ;[46,47] export[48,54] name[55,56] ,[56,57] *[58,59] name[60,62] name[63,64] name[65,69] string[70,75|71,74]="mod" ;[75,76] export[77,83] name[84,85] ,[85,86] {[87,88] name[89,92] }[93,94] name[95,99] string[100,105|101,104]="mod" ;[105,106] export[107,113] *[114,115] name[116,118] name[119,120] name[121,125] string[126,131|127,130]="mod" ;[131,132] export[133,139] {[140,141] name[142,192] }[193,194] name[195,199] string[200,232|201,231]="fooooooooooooooooooooooooooooo" ;[232,233] export[234,240] name[241,244] name[245,249] string[250,282|251,281]="barrrrrrrrrrrrrrrrrrrrrrrrrrrr" ;[282,283] export[284,290] {[291,292] name[293,340] ,[340,341] name[342,390] }[392,393] name[394,398] string[399,431|400,430]="fooooooooooooooooooooooooooooo" ;[431,432] end=433
```

## parses: tree

```
undefined
```

## parses: errors

```
error[34,35]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:7)
```
