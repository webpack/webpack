## tokenizes: tokens

```
`[0,1] template[1,7] ${[7,9] num[9,11] ;[11,12] name[12,16] `[16,17] error[17,18]:unterminated-template end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:11)
```
