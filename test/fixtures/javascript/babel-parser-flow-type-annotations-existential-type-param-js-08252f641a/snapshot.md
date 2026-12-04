## tokenizes: tokens

```
name[0,4] name[5,10] </>/<=/>=[10,11] name[11,12] </>/<=/>=[12,13] =[14,15] name[16,22] </>/<=/>=[22,23] name[23,24] ,[24,25] *[26,27] </>/<=/>=[27,28] ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
