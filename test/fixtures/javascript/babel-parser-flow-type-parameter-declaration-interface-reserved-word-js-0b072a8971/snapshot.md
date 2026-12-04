## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[16,22] </>/<=/>=[22,23] name[23,24] </>/<=/>=[24,25] ([25,26] )[26,27] :[27,28] void[29,33] ;[33,34] delete[37,43] </>/<=/>=[43,44] name[44,45] </>/<=/>=[45,46] ([46,47] )[47,48] :[48,49] void[50,54] ;[54,55] name[58,63] </>/<=/>=[63,64] name[64,65] </>/<=/>=[65,66] ([66,67] )[67,68] :[68,69] void[70,74] ;[74,75] do[78,80] </>/<=/>=[80,81] name[81,82] </>/<=/>=[82,83] ([83,84] )[84,85] :[85,86] void[87,91] ;[91,92] }[93,94] ;[94,95] end=96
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
