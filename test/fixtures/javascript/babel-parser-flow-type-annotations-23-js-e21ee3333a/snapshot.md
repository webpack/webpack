## tokenizes: tokens

```
name[0,1] =[1,2] {[2,3] name[3,5] </>/<=/>=[5,6] name[6,7] </>/<=/>=[7,8] ([8,9] name[9,10] :[10,11] name[12,13] )[13,14] :[14,15] name[16,17] {[18,19] }[19,20] }[20,21] end=21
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
