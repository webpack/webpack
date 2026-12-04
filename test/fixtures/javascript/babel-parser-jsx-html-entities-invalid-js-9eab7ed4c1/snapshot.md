## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,2] </>/<=/>=[2,3] &[8,9] name[9,12] &[17,18] name[18,22] ;[22,23] &[28,29] name[29,32] ;[33,34] &[39,40] name[40,44] ;[44,45] &[50,51] error[52,52]:invalid-or-unexpected-token end=52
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
