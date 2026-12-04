## tokenizes: tokens

```
name[0,1] ?[2,3] ([4,5] name[5,6] )[6,7] :[7,8] name[9,10] =>[11,13] ([14,15] name[15,16] )[16,17] :[18,19] name[20,21] =>[22,24] name[25,26] ;[26,27] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,19]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:18)
```
