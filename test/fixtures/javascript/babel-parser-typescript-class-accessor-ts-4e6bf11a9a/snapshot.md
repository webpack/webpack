## tokenizes: tokens

```
name[0,8] class[9,14] name[15,18] {[19,20] name[23,31] name[32,36] :[36,37] name[38,44] =[45,46] num[47,48] ;[48,49] name[52,58] name[59,67] name[68,73] :[73,74] name[75,81] =[82,83] num[84,85] ;[85,86] name[89,97] privateId[98,104|99,104]="prop3" :[104,105] name[106,112] =[113,114] num[115,116] ;[116,117] name[120,128] [[129,130] name[130,135] ][135,136] :[136,137] name[138,144] =[145,146] num[147,148] ;[148,149] name[152,159] name[160,168] name[169,174] :[174,175] name[176,182] =[183,184] num[185,186] ;[186,187] name[190,198] name[199,207] name[208,213] :[213,214] name[215,221] ;[221,222] }[223,224] end=225
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
