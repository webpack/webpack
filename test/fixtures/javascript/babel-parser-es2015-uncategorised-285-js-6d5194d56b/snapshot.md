## tokenizes: tokens

```
([0,1] {[1,2] num[3,4] }[5,6] )[6,7] =>[8,10] {[11,12] }[12,13] end=13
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
