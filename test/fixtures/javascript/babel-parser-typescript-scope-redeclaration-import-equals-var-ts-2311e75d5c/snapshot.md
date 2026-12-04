## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[14,15] import[16,22] name[23,24] =[25,26] name[27,28] ;[28,29] var[30,33] name[34,35] ;[35,36] end=37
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
