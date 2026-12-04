## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] {[6,7] }[7,8] ?[9,10] num[11,12] :[13,14] num[15,16] ;[16,17] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
