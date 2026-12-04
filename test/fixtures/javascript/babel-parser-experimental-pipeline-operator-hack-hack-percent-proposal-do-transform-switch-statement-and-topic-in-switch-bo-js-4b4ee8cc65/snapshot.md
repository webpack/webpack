## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] switch[16,22] ([23,24] name[24,30] )[30,31] {[32,33] case[38,42] num[43,44] :[44,45] %[46,47] ;[47,48] case[53,57] num[58,59] :[59,60] %[61,62] +/-[63,64] num[65,66] ;[66,67] default[72,79] :[79,80] %[81,82] +/-[83,84] num[85,87] ;[87,88] }[91,92] }[93,94] end=95
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
