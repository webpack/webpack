## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] name[9,12] ?.[12,14] [[14,15] string[15,18|16,17]="a" ][18,19] ;[19,20] name[22,26] name[27,28] =[29,30] name[31,34] [[34,35] string[35,38|36,37]="a" ][38,39] ?.[39,41] [[41,42] string[42,45|43,44]="b" ][45,46] ;[46,47] name[49,53] name[54,55] =[56,57] name[58,61] ?.[61,63] [[63,64] string[64,67|65,66]="a" ][67,68] [[68,69] string[69,72|70,71]="b" ][72,73] ;[73,74] name[76,80] name[81,82] =[83,84] name[85,88] ?.[88,90] [[90,91] string[91,94|92,93]="a" ][94,95] ?.[95,97] [[97,98] string[98,101|99,100]="b" ][101,102] ;[102,103] end=104
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
