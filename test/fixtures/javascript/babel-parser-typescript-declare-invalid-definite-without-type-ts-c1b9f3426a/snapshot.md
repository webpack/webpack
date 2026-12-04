## tokenizes: tokens

```
name[0,7] var[8,11] name[12,13] !/~[13,14] ;[14,15] name[16,23] name[24,27] name[28,29] !/~[29,30] ;[30,31] name[32,39] const[40,45] name[46,47] !/~[47,48] ;[48,49] {[50,51] name[54,61] name[62,67] name[68,69] !/~[69,70] ;[70,71] name[74,81] name[82,87] name[88,93] name[94,96] !/~[96,97] ;[97,98] }[99,100] end=101
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
