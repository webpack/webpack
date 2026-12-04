## tokenizes: tokens

```
{[0,1] while[4,9] ([10,11] num[11,12] )[12,13] name[14,19] name[20,21] =[22,23] name[24,27] ;[27,28] for[31,34] ([35,36] ;[36,37] ;[37,38] )[38,39] name[40,45] name[46,47] =[48,49] name[50,53] ;[53,54] do[57,59] name[60,65] name[66,67] =[68,69] name[70,73] ;[73,74] while[75,80] ([81,82] num[82,83] )[83,84] ;[84,85] if[88,90] ([91,92] num[92,93] )[93,94] name[95,100] name[101,102] =[103,104] name[105,108] ;[108,109] with[112,116] ([117,118] num[118,119] )[119,120] name[121,126] name[127,128] =[129,130] name[131,134] ;[134,135] name[138,143] :[143,144] name[145,150] name[151,152] =[153,154] name[155,158] ;[158,159] }[160,161] end=162
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,19]:unexpected-lexical-declaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration is not allowed in single-statement positions (2:12)
```
