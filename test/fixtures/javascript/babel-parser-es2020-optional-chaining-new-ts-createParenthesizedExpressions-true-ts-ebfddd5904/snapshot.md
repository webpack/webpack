## tokenizes: tokens

```
new[0,3] name[4,7] ?.[7,9] name[9,12] ([12,13] )[13,14] ;[14,15] new[16,19] name[20,23] .[23,24] name[24,27] ?.[27,29] ([29,30] )[30,31] ;[31,32] new[33,36] name[37,40] ?.[40,42] name[42,45] !/~[45,46] ([46,47] )[47,48] new[49,52] name[53,56] ?.[56,58] [[58,59] num[59,60] ][60,61] ;[61,62] new[63,66] name[67,70] ?.[70,72] name[72,75] !/~[75,76] [[76,77] num[77,78] ][78,79] ;[79,80] new[82,85] ([86,87] name[87,90] ?.[90,92] name[92,95] )[95,96] ([96,97] )[97,98] ;[98,99] end=100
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
