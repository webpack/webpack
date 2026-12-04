## tokenizes: tokens

```
new[0,3] name[4,5] <</>>/>>>[5,7] name[7,8] </>/<=/>=[8,9] ([9,10] name[10,11] :[11,12] name[13,14] )[14,15] =>[16,18] void[19,23] </>/<=/>=[23,24] ([24,25] )[25,26] ;[26,27] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:11)
```
