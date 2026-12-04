## tokenizes: tokens

```
name[0,3] name[4,5] :[6,7] *[8,9] =[10,11] ([12,13] name[13,14] :[15,16] null[17,21] |[22,23] *[24,25] )[25,26] :[27,28] ([29,30] *[30,31] )[31,32] =>[33,35] {[36,37] }[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,7]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:6)
```
