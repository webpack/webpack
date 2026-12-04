## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] {[10,11] delete[14,20] </>/<=/>=[20,21] name[21,22] </>/<=/>=[22,23] ([23,24] name[24,25] =[26,27] </>/<=/>=[28,29] name[29,32] /[33,34] </>/<=/>=[34,35] )[35,36] {[37,38] }[38,39] ,[39,40] }[41,42] end=43
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,20]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'delete' (2:2)
```
