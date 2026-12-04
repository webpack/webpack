## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] }[9,10] comment[11,77|13,77|11,13]// name[78,83] </>/<=/>=[83,84] name[84,85] ,[85,86] </>/<=/>=[86,87] ([87,88] )[88,89] =>[90,92] {[93,94] }[94,95] ([97,98] name[98,99] name[100,102] name[103,106] )[106,107] .[107,108] name[108,109] =[110,111] num[112,113] ;[113,114] end=115
```

## parses: tree

```
undefined
```

## parses: errors

```
error[86,87]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:8)
```
