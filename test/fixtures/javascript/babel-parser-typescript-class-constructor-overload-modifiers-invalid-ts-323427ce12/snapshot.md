## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[14,25] ([25,26] name[26,32] name[33,34] :[34,35] name[36,42] ,[42,43] name[44,51] name[52,53] :[53,54] name[55,61] )[61,62] ;[62,63] name[68,79] ([79,80] name[80,89] name[90,91] :[91,92] name[93,99] ,[99,100] name[101,109] name[110,111] :[111,112] name[113,119] )[119,120] ;[120,121] name[126,137] ([137,138] name[138,139] :[139,140] name[141,144] ,[144,145] name[146,147] :[147,148] name[149,152] )[152,153] {[154,155] }[155,156] }[157,158] end=159
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[26,32]:unexpected-reserved-word error[33,34]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'public' is reserved (2:16)
```
