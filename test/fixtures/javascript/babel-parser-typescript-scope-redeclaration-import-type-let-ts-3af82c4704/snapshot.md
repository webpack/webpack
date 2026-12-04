## tokenizes: tokens

```
import[0,6] name[7,12] ,[12,13] {[14,15] name[16,20] name[21,28] }[29,30] name[31,35] string[36,43|37,42]="react" ;[43,44] import[45,51] name[52,56] {[57,58] name[59,60] }[61,62] name[63,67] string[68,75|69,74]="react" ;[75,76] import[77,83] name[84,88] {[89,90] name[91,92] name[93,95] name[96,97] }[98,99] name[100,104] string[105,112|106,111]="react" ;[112,113] name[115,118] name[119,126] :[126,127] name[128,135] </>/<=/>=[135,136] {[136,137] }[137,138] </>/<=/>=[138,139] =[140,141] name[142,147] .[147,148] name[148,161] ([161,162] {[162,163] }[163,164] )[164,165] ;[165,166] name[167,170] name[171,172] :[172,173] name[174,175] =[176,177] num[178,179] ;[179,180] name[181,184] name[185,186] :[186,187] name[188,189] =[190,191] num[192,193] ;[193,194] end=195
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,28]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:21)
```
