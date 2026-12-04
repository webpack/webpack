## tokenizes: tokens

```
name[0,5] ([6,7] %[7,8] %[8,9] name[9,14] %[14,15] %[15,16] )[16,17] =>[18,20] %[21,22] %[22,23] name[23,27] %[27,28] %[28,29] ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
