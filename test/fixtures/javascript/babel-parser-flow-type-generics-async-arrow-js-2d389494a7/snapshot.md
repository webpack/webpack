## tokenizes: tokens

```
name[0,5] </>/<=/>=[6,7] name[7,8] </>/<=/>=[8,9] ([9,10] name[10,12] :[12,13] ([14,15] )[15,16] =>[17,19] name[20,21] )[21,22] =>[23,25] name[26,28] ;[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
