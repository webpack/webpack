## tokenizes: tokens

```
name[0,3] name[4,7] ;[7,8] export[9,15] name[16,20] {[21,22] name[23,26] }[27,28] ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:7)
```
