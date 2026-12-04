## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] name[9,12] </>/<=/>=[12,13] |[16,17] {[18,19] name[19,23] :[23,24] string[25,28|26,27]="A" }[28,29] |[32,33] {[34,35] name[35,39] :[39,40] string[41,44|42,43]="B" }[44,45] </>/<=/>=[46,47] ;[47,48] name[50,54] name[55,56] =[57,58] name[59,62] </>/<=/>=[62,63] &[66,67] {[68,69] name[69,73] :[73,74] string[75,78|76,77]="A" }[78,79] &[82,83] {[84,85] name[85,89] :[89,90] string[91,94|92,93]="B" }[94,95] </>/<=/>=[96,97] ;[97,98] end=99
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
