## tokenizes: tokens

```
name[0,5] name[6,7] =[8,9] null[10,14] ,[14,15] {[16,17] }[17,18] =[19,20] null[21,25] ;[25,26] name[27,32] name[33,34] =[35,36] null[37,41] ,[41,42] [[43,44] ][44,45] =[46,47] null[48,52] ;[52,53] name[54,59] {[60,61] }[61,62] =[63,64] null[65,69] ;[69,70] end=71
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:16)
```
