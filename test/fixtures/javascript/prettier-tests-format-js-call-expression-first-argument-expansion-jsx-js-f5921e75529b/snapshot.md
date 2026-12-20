## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,5] name[6,12] =[12,13] {[13,14] name[14,18] ([18,19] function[19,27] ([28,29] )[29,30] {[31,32] name[32,36] ([36,37] string[37,40|38,39]="!" )[40,41] ;[41,42] }[43,44] ,[44,45] name[46,50] )[50,51] }[51,52] </>/<=/>=[52,53] name[53,60] </>/<=/>=[60,61] error[62,67]:unterminated-reg-exp end=62
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:0)
```
