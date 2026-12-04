## tokenizes: tokens

```
{[0,1] switch[4,10] ([10,11] num[11,12] )[12,13] {[14,15] case[20,24] num[25,26] :[26,27] {[34,35] }[35,36] name[43,48] name[49,50] =[51,52] name[53,56] ([56,57] )[57,58] ;[58,59] default[64,71] :[71,72] {[79,80] }[80,81] name[88,93] name[94,95] =[96,97] name[98,101] ([101,102] )[102,103] ;[103,104] }[107,108] }[109,110] end=111
```

## parses: tree

```
undefined
```

## parses: errors

```
error[43,48]:unexpected-using-declaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration cannot appear in the top level when source type is `script` or in the bare case statement (5:6)
```
