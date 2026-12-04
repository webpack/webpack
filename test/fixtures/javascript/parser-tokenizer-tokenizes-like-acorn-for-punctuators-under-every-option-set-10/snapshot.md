## tokenizes: tokens

```
name[0,1] .[1,2] .[2,3] name[3,4] ;[4,5] name[6,7] ...[7,10] name[10,11] end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```
