## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] name[7,10] :[10,11] name[12,15] :[15,16] function[17,25] name[26,29] ([29,30] )[30,31] {[31,32] }[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,25]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:17)
```
