## tokenizes: tokens

```
{[0,1] while[4,9] ([10,11] num[11,12] )[12,13] name[14,19] name[20,25] name[26,27] =[28,29] name[30,33] ;[33,34] for[37,40] ([41,42] ;[42,43] num[43,44] ;[44,45] )[45,46] name[47,52] name[53,58] name[59,60] =[61,62] name[63,66] ;[66,67] do[70,72] name[73,78] name[79,84] name[85,86] =[87,88] name[89,92] ;[92,93] while[94,99] ([100,101] num[101,102] )[102,103] ;[103,104] if[107,109] ([110,111] num[111,112] )[112,113] name[114,119] name[120,125] name[126,127] =[128,129] name[130,133] ;[133,134] with[137,141] ([142,143] num[143,144] )[144,145] name[146,151] name[152,157] name[158,159] =[160,161] name[162,165] ;[165,166] name[169,174] :[174,175] name[176,181] name[182,187] name[188,189] =[190,191] name[192,195] ;[195,196] }[197,198] end=199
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
