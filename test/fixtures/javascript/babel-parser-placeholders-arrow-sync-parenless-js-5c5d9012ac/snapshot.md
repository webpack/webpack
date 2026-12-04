## tokenizes: tokens

```
%[0,1] %[1,2] name[2,7] %[7,8] %[8,9] =>[10,12] %[13,14] %[14,15] name[15,19] %[19,20] %[20,21] ;[21,22] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
