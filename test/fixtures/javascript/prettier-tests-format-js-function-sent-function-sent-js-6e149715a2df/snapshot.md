## tokenizes: tokens

```
function[0,8] *[9,10] name[10,15] ([15,16] name[16,21] =[21,22] num[22,23] )[23,24] {[25,26] name[30,33] name[34,43] =[43,44] num[44,45] ;[45,46] do[50,52] {[53,54] switch[62,68] ([69,70] name[70,77] =[78,79] function[80,88] .[88,89] name[89,93] )[93,94] {[94,95] case[106,110] name[111,120] :[120,121] break[122,127] ;[127,128] case[139,143] string[144,150|145,149]="done" :[150,151] return[152,158] name[159,164] ;[164,165] default[176,183] :[183,184] name[185,194] =[195,196] name[197,203] ([203,204] name[204,211] )[211,212] ;[212,213] }[221,222] name[230,235] name[236,241] _=[242,244] name[245,254] ;[254,255] }[259,260] while[261,266] ([267,268] true[268,272] )[272,273] }[274,275] end=276
```

## parses: tree

```
undefined
```

## parses: errors

```
error[88,89]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (4:33)
```
