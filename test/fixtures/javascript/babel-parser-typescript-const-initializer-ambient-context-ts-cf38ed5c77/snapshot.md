## tokenizes: tokens

```
name[0,7] name[8,17] name[18,19] {[20,21] name[24,28] name[29,30] {[31,32] name[37,39] =[40,41] num[42,43] }[46,47] export[51,57] const[58,63] name[64,70] =[71,72] string[73,76|74,75]="2" ;[76,77] export[80,86] const[87,92] name[93,99] =[100,101] num[102,104]=1 ;[104,105] export[108,114] const[115,120] name[121,127] =[128,129] num[130,132]=0n ;[132,133] export[136,142] const[143,148] name[149,164] =[165,166] +/-[167,168] num[168,170]=0n ;[170,171] export[174,180] const[181,186] name[187,202] =[203,204] +/-[205,206] num[206,207] ;[207,208] export[211,217] const[218,223] name[224,232] =[233,234] `[235,236] template[236,238] `[238,239] ;[239,240] export[243,249] const[250,255] name[256,261] =[262,263] false[264,269] ;[269,270] export[273,279] const[280,285] name[286,290] =[291,292] true[293,297] ;[297,298] export[301,307] const[308,313] name[314,318] =[319,320] name[321,322] .[322,323] name[323,325] ;[325,326] }[327,328] end=329
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
