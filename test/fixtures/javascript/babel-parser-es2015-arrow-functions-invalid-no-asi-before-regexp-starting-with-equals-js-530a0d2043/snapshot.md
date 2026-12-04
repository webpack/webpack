## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] {[6,7] }[7,8] regexp[9,12|10,11]=/=/ ;[12,13] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
