## tokenizes: tokens

```
([0,1] +/-[1,2] num[2,3] **[4,6] num[7,8] )[8,9] ;[9,10] end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:4)
```
