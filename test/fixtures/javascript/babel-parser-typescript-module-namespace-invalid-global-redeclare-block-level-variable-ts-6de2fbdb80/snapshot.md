## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] name[7,13] ;[13,14] name[16,22] {[23,24] name[27,30] name[31,32] :[32,33] name[34,40] ;[40,41] }[42,43] end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
