## tokenizes: tokens

```
const[0,5] name[6,8] :[8,9] ([10,11] name[12,18] ,[18,19] ?[20,21] name[21,27] )[28,29] =>[30,32] void[33,37] =[38,39] ([40,41] name[42,44] ,[44,45] name[46,48] )[49,50] =>[51,53] name[54,56] ;[56,57] const[58,63] name[64,67] :[67,68] ([69,70] name[71,77] ,[77,78] ?[79,80] name[80,86] ,[86,87] )[88,89] =>[90,92] void[93,97] =[98,99] ([100,101] name[102,104] ,[104,105] name[106,108] ,[108,109] )[110,111] =>[112,114] name[115,117] ;[117,118] end=119
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
