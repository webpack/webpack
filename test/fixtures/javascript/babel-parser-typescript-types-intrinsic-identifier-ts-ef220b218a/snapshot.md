## tokenizes: tokens

```
name[0,4] name[5,14] =[15,16] num[17,18] ;[18,19] function[20,28] name[29,32] ([32,33] name[33,34] :[34,35] name[36,45] )[45,46] :[46,47] name[48,57] {[58,59] var[62,65] name[66,67] :[67,68] name[69,78] =[79,80] num[81,82] ;[82,83] name[86,90] name[91,92] =[93,94] num[95,96] |[97,98] name[99,108] ;[108,109] name[112,116] name[117,120] =[121,122] name[123,132] .[132,133] name[133,136] ;[136,137] }[138,139] end=140
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
