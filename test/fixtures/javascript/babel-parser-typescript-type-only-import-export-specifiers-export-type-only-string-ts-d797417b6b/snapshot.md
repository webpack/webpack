## tokenizes: tokens

```
export[0,6] {[7,8] name[9,13] string[14,17|15,16]="a" }[18,19] name[20,24] string[25,28|26,27]="m" ;[28,29] export[30,36] {[37,38] name[39,43] string[44,47|45,46]="b" name[48,50] name[51,52] }[53,54] name[55,59] string[60,63|61,62]="m" ;[63,64] export[65,71] {[72,73] name[74,78] string[79,82|80,81]="d" name[83,85] string[86,89|87,88]="e" }[90,91] name[92,96] string[97,100|98,99]="m" ;[100,101] export[102,108] {[109,110] name[111,115] string[116,121|117,120]="f g" name[122,124] string[125,130|126,129]="h i" }[131,132] name[133,137] string[138,141|139,140]="m" ;[141,142] end=143
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
