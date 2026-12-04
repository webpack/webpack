## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,4] name[5,8] =[8,9] {[9,10] name[10,17] .[17,18] name[18,21] ([21,22] string[22,27|23,26]="foo" )[27,28] ,[28,29] name[30,34] .[34,35] name[35,44] ([44,45] name[45,50] )[50,51] }[51,52] /[53,54] </>/<=/>=[54,55] end=55
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
