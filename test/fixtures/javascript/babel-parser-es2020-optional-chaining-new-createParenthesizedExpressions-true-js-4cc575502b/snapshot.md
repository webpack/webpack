## tokenizes: tokens

```
new[0,3] name[4,7] ?.[7,9] name[9,12] ([12,13] )[13,14] ;[14,15] new[16,19] name[20,23] .[23,24] name[24,27] ?.[27,29] ([29,30] )[30,31] ;[31,32] new[33,36] name[37,40] ?.[40,42] [[42,43] num[43,44] ][44,45] ;[45,46] new[48,51] ([52,53] name[53,56] ?.[56,58] name[58,61] )[61,62] ([62,63] )[63,64] ;[64,65] end=66
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,9]:optional-chaining-no-new
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in the callee of new expressions (1:7)
```
