## tokenizes: tokens

```
name[0,5] %[6,7] %[7,8] name[8,13] %[13,14] %[14,15] =>[16,18] %[19,20] %[20,21] name[21,25] %[25,26] %[26,27] ;[27,28] end=29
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
