## tokenizes: tokens

```
import[0,6] {[7,8] name[8,12] }[12,13] name[14,18] string[19,24|20,23]="foo" ;[24,25] import[26,32] {[33,34] name[34,38] name[39,40] }[40,41] name[42,46] string[47,52|48,51]="foo" ;[52,53] import[54,60] {[61,62] name[62,66] name[67,69] }[69,70] name[71,75] string[76,81|77,80]="foo" ;[81,82] import[83,89] {[90,91] name[91,95] name[96,98] name[99,101] name[102,105] }[105,106] name[107,111] string[112,117|113,116]="foo" ;[117,118] import[119,125] {[126,127] name[127,131] name[132,133] name[134,136] name[137,138] }[138,139] name[140,144] string[145,150|146,149]="foo" ;[150,151] import[152,158] {[159,160] name[160,164] switch[165,171] }[171,172] name[173,177] string[178,183|179,182]="foo" ;[183,184] import[186,192] {[193,194] typeof[194,200] name[201,203] }[203,204] name[205,209] string[210,215|211,214]="foo" ;[215,216] import[217,223] {[224,225] typeof[225,231] name[232,235] }[235,236] name[237,241] string[242,247|243,246]="foo" ;[247,248] import[249,255] {[256,257] typeof[257,263] name[264,265] name[266,268] name[269,271] }[271,272] name[273,277] string[278,283|279,282]="foo" ;[283,284] import[285,291] {[292,293] typeof[293,299] name[300,307] }[307,308] name[309,313] string[314,319|315,318]="foo" ;[319,320] end=321
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[34,38]:var-redeclaration error[39,40]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'type' has already been declared (2:8)
```
