## tokenizes: tokens

```
name[0,9] name[10,15] {[16,17] name[18,19] :[19,20] name[21,27] ,[27,28] name[29,30] :[30,31] name[32,38] }[39,40] name[41,50] name[51,55] {[56,57] name[58,59] :[59,60] name[61,67] ;[67,68] name[69,70] :[70,71] name[72,78] }[79,80] name[81,90] name[91,98] {[99,100] name[105,106] :[106,107] name[108,114] name[119,120] :[120,121] name[122,128] }[129,130] end=131
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
