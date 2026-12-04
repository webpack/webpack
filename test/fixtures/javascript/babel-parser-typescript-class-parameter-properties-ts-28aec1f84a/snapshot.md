## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[14,25] ([25,26] name[35,43] name[44,45] ,[45,46] name[55,61] name[62,64] :[64,65] name[66,72] ,[72,73] name[82,91] name[92,94] ?[94,95] ,[95,96] name[105,112] name[113,115] ?[115,116] :[116,117] name[118,124] ,[124,125] name[134,140] name[141,149] name[150,153] ,[153,154] comment[163,197|165,197|163,165]// name[206,214] name[215,216] =[217,218] num[219,220] ,[220,221] name[230,236] name[237,238] ?[238,239] :[239,240] name[241,247] =[248,249] num[250,251] )[251,252] {[253,254] }[254,255] }[256,257] end=258
```

## parses: tree

```
undefined
```

## parses: errors

```
error[44,45]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:17)
```
