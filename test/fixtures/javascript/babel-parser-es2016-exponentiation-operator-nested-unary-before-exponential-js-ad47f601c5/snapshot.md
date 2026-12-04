## tokenizes: tokens

```
([0,1] +/-[1,2] +/-[2,3] num[3,4] **[5,7] num[8,9] )[9,10] ;[10,11] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,7]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
