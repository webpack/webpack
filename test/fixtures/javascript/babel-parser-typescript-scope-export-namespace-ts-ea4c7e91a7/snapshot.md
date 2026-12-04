## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[13,14] export[16,22] {[23,24] name[25,26] }[27,28] ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
