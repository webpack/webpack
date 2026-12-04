## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[18,19] ([19,20] )[20,21] ;[21,22] name[27,28] ([28,29] name[29,30] ?[30,31] :[31,32] name[33,39] ,[39,40] ...[41,44] name[44,45] :[45,46] name[47,53] [[53,54] ][54,55] )[55,56] :[56,57] void[58,62] ;[62,63] }[64,65] end=66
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
