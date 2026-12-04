## tokenizes: tokens

```
name[0,1] =[1,2] function[2,10] </>/<=/>=[10,11] name[11,12] ,[12,13] name[13,14] </>/<=/>=[14,15] ([15,16] )[16,17] {[18,19] }[19,20] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
