## tokenizes: tokens

```
name[0,3] name[4,7] ;[7,8] name[9,15] {[16,17] export[20,26] {[27,28] name[29,32] }[33,34] ;[34,35] }[36,37] end=38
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
throws: Unexpected token (2:7)
```
