## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] ([21,22] name[22,23] =[24,25] name[26,27] =[28,29] name[30,35] num[36,37] )[37,38] =>[39,41] {[42,43] }[43,44] ;[44,45] }[46,47] name[48,53] ([54,55] name[55,56] =[57,58] name[59,60] =[61,62] name[63,68] )[68,69] =>[70,72] {[73,74] }[74,75] ;[75,76] name[77,82] ([83,84] {[84,85] name[86,87] =[88,89] name[90,91] =[92,93] name[94,99] }[100,101] )[101,102] =>[103,105] {[106,107] }[107,108] ;[108,109] end=110
```

## parses: tree

```
undefined
```

## parses: errors

```
error[30,35]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Await expression cannot be a default value (1:30)
```
