## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[16,19] ([19,20] [[20,21] ][21,22] ?[22,23] )[23,24] :[24,25] void[26,30] ;[30,31] name[34,37] ([37,38] {[38,39] }[39,40] ,[40,41] [[42,43] ][43,44] ?[44,45] )[45,46] :[46,47] name[48,51] ;[51,52] name[55,58] ([58,59] name[59,60] :[60,61] name[62,68] ,[68,69] name[70,71] :[71,72] name[73,79] ,[79,80] [[81,82] ][82,83] ?[83,84] )[84,85] :[85,86] void[87,91] ;[91,92] }[93,94] end=95
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
