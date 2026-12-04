## tokenizes: tokens

```
([0,1] %[1,2] %[2,3] name[3,8] %[8,9] %[9,10] )[10,11] =>[12,14] %[15,16] %[16,17] name[17,21] %[21,22] %[22,23] ;[23,24] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[1,2]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:1)
```
