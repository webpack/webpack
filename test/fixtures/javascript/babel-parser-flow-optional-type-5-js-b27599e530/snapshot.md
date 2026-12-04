## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] :[6,7] name[8,9] ?[10,11] name[12,13] :[14,15] name[16,17] ?[18,19] name[20,21] :[22,23] name[24,25] ?[26,27] name[28,29] :[30,31] name[32,33] ?[34,35] name[36,37] :[38,39] name[40,41] ?[42,43] name[44,45] :[46,47] name[48,49] ?[50,51] name[52,53] :[54,55] ([56,57] name[57,58] ?[59,60] name[61,62] :[63,64] =[65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
undefined
```

## parses: errors

```
error[65,66]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:65)
```
