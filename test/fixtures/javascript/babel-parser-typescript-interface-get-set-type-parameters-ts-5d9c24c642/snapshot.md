## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] name[22,25] </>/<=/>=[25,26] name[26,27] </>/<=/>=[27,28] ([28,29] )[29,30] :[30,31] name[32,38] ;[38,39] name[42,45] name[46,49] </>/<=/>=[49,50] name[50,51] </>/<=/>=[51,52] ([52,53] name[53,54] )[54,55] ;[55,56] }[57,58] end=59
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
