## tokenizes: tokens

```
name[0,4] ([4,5] name[5,6] :[6,7] name[8,9] )[9,10] ;[10,11] name[12,16] </>/<=/>=[16,17] name[17,18] </>/<=/>=[18,19] ([19,20] name[20,21] :[21,22] name[23,24] )[24,25] ;[25,26] end=27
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
