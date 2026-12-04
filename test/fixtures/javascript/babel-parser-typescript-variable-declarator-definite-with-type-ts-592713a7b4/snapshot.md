## tokenizes: tokens

```
var[0,3] name[4,5] !/~[5,6] :[6,7] name[8,14] ;[14,15] name[16,19] name[20,21] !/~[21,22] :[22,23] name[24,30] ;[30,31] const[32,37] name[38,39] !/~[39,40] :[40,41] name[42,48] ;[48,49] {[50,51] name[54,59] name[60,61] !/~[61,62] :[62,63] name[64,70] ;[70,71] name[74,79] name[80,85] name[86,88] !/~[88,89] :[89,90] name[91,97] ;[97,98] }[99,100] end=101
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
